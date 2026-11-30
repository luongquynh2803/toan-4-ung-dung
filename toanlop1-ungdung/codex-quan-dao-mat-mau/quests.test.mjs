import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';
import { lines } from './narration.mjs';
import { makeQuest, quests, readProgress, remainingSquares, squareEdges } from './quests.mjs';

const route = {
  bridge: [['supply-0', 'slot-7'], 'slot-5', 'slot-6'],
  swap: ['swap', 'number-7'],
  zero: [['basket-empty', 'basket-full'], 'number-6'],
  merge: ['cell-0-0', 'cell-1-0', 'cell-2-0', 'number-8'],
  meals: ['plate-1', 'plate-2', 'plate-4', ['meal-0', 'plate-5'], 'number-2'],
  apples: [['apple-0', 'basket'], 'apple-6', 'number-5'],
  candles: ['keep', ...Array.from({ length: 8 }, (_, i) => 'candle-' + i), 'number-0'],
  supplies: ['cargo-5', 'cargo-4', 'cargo-6', 'cargo-5', 'cargo-6', 'cargo-4', 'number-4'],
  equation: ['digit-1-middle'],
  squares: ['h0', 'h5'],
  cubes: ['spread', 'cube-0-0', 'cube-1-0', 'same'],
  dice: ['dice', 'dice', 'dice', 'number-3'],
  row: ['filter', 'number-3'],
  beacon: [...Array(4).fill(['charge-0', 'dock']), ...Array(6).fill('tower')],
};

for (const { id, title } of quests) {
  test(title + ' reaches its actual completion condition', () => {
    const puzzle = makeQuest(id);
    assert.equal(puzzle.act('invalid'), 'retry');
    assert.equal(puzzle.result, '');
    for (const [i, action] of route[id].entries()) {
      const args = typeof action === 'string' ? [action] : action;
      const response = puzzle.act(...args);
      const last = i === route[id].length - 1;
      assert.notEqual(response, 'retry', args.join(' → '));
      assert.equal(response === 'complete', last);
    }
    assert.ok(puzzle.result);
    assert.equal(puzzle.act(...[].concat(route[id].at(-1))), 'closed');
  });
}

test('misplaced plank does not advance the bridge', () => {
  const puzzle = makeQuest('bridge');
  assert.equal(puzzle.act('supply-0', 'slot-4'), 'retry');
  assert.equal(puzzle.act('supply-0'), 'selected');
  assert.equal(puzzle.view().tally, '5 / 8');
  assert.equal(puzzle.act('slot-7'), 'step');
  assert.equal(puzzle.act('slot-7'), 'retry');
  assert.equal(puzzle.view().tally, '6 / 8');
});

test('square grid accepts all valid pairs and can undo wrong pairs', () => {
  assert.equal(remainingSquares(new Set()).length, 5);
  let solutions = 0;
  let rejected = 0;
  for (const [index, a] of squareEdges.entries()) {
    for (const b of squareEdges.slice(index + 1)) {
      const puzzle = makeQuest('squares');
      const remaining = remainingSquares(new Set([a.id, b.id])).length;
      assert.equal(puzzle.act(a.id), 'step');
      assert.equal(puzzle.act(b.id), remaining === 2 ? 'complete' : 'retry');
      if (remaining === 2) {
        solutions += 1;
      } else {
        rejected += 1;
        assert.equal(puzzle.act(b.id), 'step');
        assert.equal(puzzle.view().items.filter(item => item.removed).length, 1);
        assert.equal(puzzle.act('undo'), 'step');
        assert.equal(puzzle.view().items.filter(item => item.removed).length, 0);
      }
    }
  }
  assert.ok(solutions > 1 && rejected > 1);
});

test('digit repair lets a child replace a wrong removed matchstick', () => {
  const puzzle = makeQuest('equation');
  assert.equal(puzzle.act('digit-0-top'), 'retry');
  assert.equal(puzzle.view().items.find(i => i.id === 'digit-0-top').removed, true);
  assert.equal(puzzle.act('digit-1-middle'), 'complete');
  assert.equal(puzzle.result, '9 − 0 = 9');
});

test('cubes retain counts per group and ignore repeated taps', () => {
  const puzzle = makeQuest('cubes');
  assert.equal(puzzle.act('same'), 'retry');
  assert.equal(puzzle.act('spread'), 'prompt');
  for (let i = 0; i < 8; i += 1) {
    assert.equal(puzzle.act('cube-0-' + i), 'count-' + (i + 1));
    assert.equal(puzzle.act('cube-1-' + i), 'count-' + (i + 1));
    assert.equal(puzzle.act('cube-1-' + i), 'step');
  }
  assert.equal(puzzle.act('different'), 'retry');
  assert.equal(puzzle.act('same'), 'complete');
  assert.equal(puzzle.result, '8 = 8');
});

test('crew can be identified by badge and voice without revealing Việt’s position', () => {
  const puzzle = makeQuest('row');
  const crew = puzzle.view().items;
  assert.deepEqual(crew.map(member => member.badge), ['Nam', 'Nữ', 'Nam', 'Nữ', 'Nam', 'Nữ']);
  assert.equal(crew[4].name, 'Việt');
  assert.equal(crew[4].label, 'Việt, bạn nam');
  assert.equal(puzzle.act('person-0'), 'voice-row-boy');
  assert.equal(puzzle.act('person-1'), 'voice-row-girl');
  assert.equal(puzzle.act('person-4'), 'voice-row-viet');
  assert.equal(puzzle.result, '');
  assert.equal(puzzle.act('filter'), 'step');
  const separated = puzzle.view().items;
  assert.ok(separated[1].z < separated[0].z);
  assert.equal(separated[4].name, 'Việt');
  assert.equal(puzzle.act('number-3'), 'complete');
});

test('lighthouse cannot consume spare light in a full target', () => {
  const puzzle = makeQuest('beacon');
  for (let i = 0; i < 4; i += 1) assert.equal(puzzle.act('dock'), 'step');
  assert.equal(puzzle.act('dock'), 'retry');
  assert.equal(puzzle.view().items.find(i => i.id === 'dock').charge, 4);
  assert.equal(puzzle.view().items.filter(i => i.kind === 'gem').length, 6);
});

test('save parsing handles a first visit, a revisit, a finished run and invalid data', () => {
  const key = 'state';
  const empty = { next: 0, gear: null, bonus: false };
  const read = value => readProgress({ getItem: query => {
    assert.equal(query, key);
    return value;
  } }, key);
  assert.deepEqual(read(null), empty);
  assert.deepEqual(read('{invalid'), empty);
  assert.deepEqual(read(JSON.stringify({ version: 2, next: 2 })), empty);
  assert.deepEqual(read(JSON.stringify({ version: 1, next: 200 })), empty);
  assert.deepEqual(read(JSON.stringify({ version: 1, next: 0, gear: 'glove', bonus: true })), empty);
  assert.deepEqual(read(JSON.stringify({ version: 1, next: 3, gear: 'lamp', bonus: true })),
    { next: 3, gear: 'lamp', bonus: true });
  assert.equal(read(JSON.stringify({ version: 1, next: quests.length })).next, quests.length);
  assert.deepEqual(readProgress({ getItem() { throw new Error('denied'); } }, key), empty);
});

test('each gameplay voice cue has a local AAC asset', async () => {
  await Promise.all(Object.keys(lines).map(async id => {
    const url = new URL('./audio/' + id + '.m4a', import.meta.url);
    const file = await stat(url);
    const bytes = await readFile(url);
    assert.ok(file.size > 1000, id);
    assert.equal(bytes.toString('ascii', 4, 8), 'ftyp', id);
  }));
});
