import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';
import { lines } from './narration.mjs';
import {
  calcReward,
  formatAlias,
  makeQuest,
  quests,
  readProgress,
  recruitedAt,
  remainingSquares,
  squareEdges,
} from './quests.mjs';

const normalRoutes = {
  bridge: [['supply-0', 'slot-7'], 'slot-5', 'slot-6'],
  missing: ['tray-2', 'tray-3', 'add-one', 'add-one', 'number-4'],
  swap: ['swap', 'number-7'],
  'boss-zero': [['basket-empty', 'basket-full'], 'number-6', 'number-8'],
  meals: ['plate-0', 'plate-2', 'plate-4', ['meal-0', 'plate-5'], 'number-2'],
  apples: [['apple-0', 'basket'], 'apple-6', 'number-5'],
  candles: [
    'keep',
    ...Array.from({ length: 8 }, (_, i) => 'candle-' + i),
    'number-0',
    'sub-candle-0',
    'sub-candle-1',
    'sub-candle-2',
    'number-3',
  ],
  supplies: ['cargo-4', 'cargo-5', 'cargo-6', 'cargo-6', 'cargo-5', 'cargo-4', 'number-4'],
  rocket: ['cell-0-0', 'cell-1-0', 'cell-2-0', 'number-8'],
  shapes: [['panel-rect', 'gate-frame']],
  equation: ['digit-1-middle'],
  squares: ['h0', 'h5'],
  cubes: ['spread', 'cube-0-0', 'cube-1-0', 'same'],
  dice: ['dice', 'number-5', 'number-6', 'number-4'],
  row: ['filter', 'number-3'],
  'boss-imu': [
    'cmp-gt',
    'number-5',
    'number-3',
    ...Array(4).fill(['charge-0', 'dock']),
    ...Array(6).fill('tower'),
  ],
};

const kingRoutes = {
  bridge: ['slot-4', 'slot-5', 'slot-6', 'slot-7'],
  missing: ['add-one', 'add-one', 'add-one', 'add-one', 'add-one', 'number-5'],
  swap: ['swap', 'number-9'],
  'boss-zero': [['basket-empty', 'basket-full'], 'number-7', 'number-9'],
  meals: ['plate-0', 'plate-1', 'plate-2', 'plate-3', 'number-3'],
  apples: ['apple-0', 'apple-1', 'apple-2', 'number-6'],
  candles: normalRoutes.candles,
  supplies: ['cargo-5', 'cargo-6', 'cargo-7', 'cargo-8', 'cargo-5', 'cargo-6', 'cargo-7', 'cargo-8', 'number-5'],
  rocket: ['cell-0-0', 'cell-1-0', 'cell-2-0', 'number-10'],
  shapes: ['panel-rect', 'panel-sq45'],
  equation: ['digit-1-middle'],
  squares: ['h1', 'h4'],
  cubes: normalRoutes.cubes,
  dice: normalRoutes.dice,
  row: normalRoutes.row,
  'boss-imu': [
    'cmp-gt',
    'cmp-eq',
    'number-5',
    'number-3',
    ...Array(4).fill('dock'),
    ...Array(6).fill('tower'),
  ],
};

for (const { id, title } of quests) {
  test(`[Normal] ${title} reaches completion with 3 shields intact`, () => {
    const q = makeQuest(id, 'normal');
    assert.equal(q.shields, 3);
    for (const [i, step] of normalRoutes[id].entries()) {
      const args = Array.isArray(step) ? step : [step];
      const res = q.act(...args);
      const isLast = i === normalRoutes[id].length - 1;
      assert.notEqual(res, 'retry', `${id} step ${args.join(' -> ')}`);
      assert.equal(res === 'complete', isLast, `${id} completion mismatch at ${i}`);
    }
    assert.ok(q.result);
    assert.ok(!q.result.includes('·'), `${id} result must not contain middot: ${q.result}`);
    assert.equal(q.shields, 3);
    assert.equal(q.act('invalid'), 'closed');
  });

  test(`[King] ${title} reaches completion`, () => {
    const q = makeQuest(id, 'king');
    for (const [i, step] of kingRoutes[id].entries()) {
      const args = Array.isArray(step) ? step : [step];
      const res = q.act(...args);
      const isLast = i === kingRoutes[id].length - 1;
      assert.equal(res === 'complete', isLast, `king ${id} step ${i}: ${res}`);
    }
    assert.ok(q.result);
    assert.ok(!q.result.includes('·'), `king ${id} result must not contain middot: ${q.result}`);
  });
}

test('Break Mode: missing tray overflow warns without breaking state', () => {
  const q = makeQuest('missing', 'normal');
  for (let i = 0; i < 4; i += 1) q.act('add-one');
  assert.equal(q.act('try-overflow'), 'break-overflow');
  assert.ok(q.view().breakText.includes('6'));
  assert.equal(q.shields, 3);
  assert.equal(q.act('number-4'), 'complete');
});

test('Break Mode: Mini-Boss Imu catches zero-trap and plus-vs-minus trap, shields floor at 1', () => {
  const q = makeQuest('boss-zero', 'normal');
  assert.equal(q.act('basket-empty', 'basket-full'), 'prompt');
  assert.equal(q.act('number-0'), 'break-zero');
  assert.equal(q.shields, 2);
  assert.equal(q.act('number-6'), 'boss-hit');
  assert.equal(q.bossHp, 1);
  assert.equal(q.act('number-6'), 'break-plus');
  assert.equal(q.shields, 1);
  assert.equal(q.act('number-9'), 'retry');
  assert.equal(q.shields, 1); // Never drops to 0 / never game over
  assert.equal(q.act('number-8'), 'complete');
  assert.equal(q.bossHp, 0);
});

test('Break Mode: apples overpick triggers gentle T-Rex warning without losing shields', () => {
  const q = makeQuest('apples', 'normal');
  assert.equal(q.act('apple-0', 'basket'), 'step');
  assert.equal(q.act('apple-1', 'basket'), 'prompt');
  assert.equal(q.act('apple-2'), 'break-overpick');
  assert.equal(q.shields, 3);
  assert.equal(q.act('number-5'), 'complete');
});

test('Break Mode: parallelogram & trapezoid trigger wind-gap break on shapes gate', () => {
  const q = makeQuest('shapes', 'normal');
  assert.equal(q.act('panel-para', 'gate-frame'), 'break-shape');
  assert.equal(q.act('panel-trap', 'gate-frame'), 'break-shape');
  assert.equal(q.shields, 1);
  assert.equal(q.act('panel-rect', 'gate-frame'), 'complete');
});

test('Matchstick 2x2 grid accepts every mathematically valid 2-stick pair and supports undo', () => {
  assert.equal(remainingSquares(new Set()).length, 5);
  let valid = 0;
  let invalid = 0;
  for (let i = 0; i < squareEdges.length; i += 1) {
    for (let j = i + 1; j < squareEdges.length; j += 1) {
      const a = squareEdges[i].id;
      const b = squareEdges[j].id;
      const q = makeQuest('squares');
      const left = remainingSquares(new Set([a, b])).length;
      assert.equal(q.act(a), 'step');
      assert.equal(q.act(b), left === 2 ? 'complete' : 'retry');
      if (left === 2) valid += 1;
      else {
        invalid += 1;
        assert.equal(q.act('undo'), 'step');
      }
    }
  }
  assert.ok(valid > 4 && invalid > 10);
});

test('Equation 9 - 8 = 9 supports wrong stick replacement and undo', () => {
  const q = makeQuest('equation');
  assert.equal(q.act('digit-0-top'), 'retry');
  assert.equal(q.act('undo'), 'step');
  assert.equal(q.act('digit-1-middle'), 'complete');
  assert.equal(q.result, '9 − 0 = 9');
});

test('Cubes stamp counts independently per group and ignore duplicate taps', () => {
  const q = makeQuest('cubes');
  assert.equal(q.act('spread'), 'prompt');
  for (let i = 0; i < 8; i += 1) {
    assert.equal(q.act('cube-0-' + i), 'count-' + (i + 1));
    assert.equal(q.act('cube-1-' + i), 'count-' + (i + 1));
    assert.equal(q.act('cube-1-' + i), 'step');
  }
  assert.equal(q.act('different'), 'retry');
  assert.equal(q.act('same'), 'complete');
});

test('Row quest preserves Việt identity, voices, and gender split', () => {
  const q = makeQuest('row');
  assert.equal(q.act('person-0'), 'voice-row-boy');
  assert.equal(q.act('person-1'), 'voice-row-girl');
  assert.equal(q.act('person-4'), 'voice-row-viet');
  assert.equal(q.act('filter'), 'step');
  const items = q.view().items;
  assert.ok(items[1].z < items[0].z);
  assert.equal(q.act('number-3'), 'complete');
});

test('Recruitment progression, gear rewards, alias formatting, and save parsing', () => {
  assert.deepEqual(recruitedAt(0), []);
  assert.deepEqual(recruitedAt(4), ['mario']);
  assert.deepEqual(recruitedAt(8), ['mario', 'sanji']);
  assert.deepEqual(recruitedAt(12), ['mario', 'sanji', 'zoro']);
  assert.deepEqual(recruitedAt(16), ['mario', 'sanji', 'zoro', 'pikachu', 'franky', 'nika']);

  assert.deepEqual(calcReward(3, 'compass'), { stars: 3, coins: 150 });
  assert.deepEqual(calcReward(3, 'glove'), { stars: 3, coins: 300 });
  assert.equal(formatAlias('Luffy và Mario cứu Zoro', 'safe'), 'Thuyền Trưởng Mũ Rơm và Anh Hùng Mũ Đỏ cứu Kiếm Sĩ Ba Kiếm');
  assert.equal(formatAlias('Luffy và Mario', 'home'), 'Luffy và Mario');

  const read = raw => readProgress({ getItem: () => raw });
  assert.equal(read(null).next, 0);
  assert.equal(read('{bad').next, 0);
  assert.equal(read(JSON.stringify({ version: 2, next: 5 })).next, 0);
  assert.equal(read(JSON.stringify({ version: 1, next: 99 })).next, 0);
  assert.deepEqual(read(JSON.stringify({ version: 1, next: 5, gear: 'compass', bonus: true, stars: 12, coins: 600, difficulty: 'king', chests: [1] })), {
    next: 5, gear: 'compass', bonus: true, stars: 12, coins: 600, difficulty: 'king', chests: [1],
  });
});

test('Every narration line has a valid local AAC .m4a asset', async () => {
  await Promise.all(Object.keys(lines).map(async id => {
    const url = new URL('./audio/' + id + '.m4a', import.meta.url);
    const info = await stat(url);
    const bytes = await readFile(url);
    assert.ok(info.size > 1000, `Audio too small: ${id}`);
    assert.equal(bytes.toString('ascii', 4, 8), 'ftyp', `Invalid m4a container: ${id}`);
  }));
});
