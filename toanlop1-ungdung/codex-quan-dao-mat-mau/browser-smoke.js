// Run in the cmux browser REPL with a dedicated test tab selected.
const testPage = globalThis.codexTestTab ? await tabs.use(globalThis.codexTestTab) : page;
await testPage.bringToFront();
await testPage.goto('http://localhost:8081/');
await testPage.locator('.codex-card').click();
await testPage.locator('#start').waitFor({ state: 'visible' });
const key = 'codex-quan-dao-mat-mau-progress-v1';
const check = (condition, message) => {
  if (!condition) throw new Error(message);
};
const play = async () => testPage.locator('#start').click();
const action = async id => testPage.locator('[data-action="' + id + '"]').click({ timeout: 8000 });
const choice = async n => action('number-' + n);
const piece = id => testPage.locator('button[data-piece="' + id + '"]');
const tap = async id => piece(id).click({ timeout: 8000 });
const waitMode = async (mode, quest = null) => {
  await testPage.locator('#game[data-mode="' + mode + '"]' + (quest ? '[data-quest="' + quest + '"]' : ''))
    .waitFor({ state: 'attached', timeout: 12000 });
};
const result = async value => {
  const shown = await testPage.locator('#result').textContent();
  check(shown === value, 'Expected ' + value + ', saw ' + shown);
};
const next = async (id, mode = 'challenge') => {
  await action('next');
  await waitMode(mode, id);
};
const save = () => testPage.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const settle = () => sleep(550);

await testPage.evaluate(key => localStorage.removeItem(key), key);
await testPage.reload();
await play();
await waitMode('intro');
await testPage.locator('#listen[data-playing="true"]').waitFor({ state: 'visible', timeout: 8000 });
check(await testPage.locator('#story-title').textContent() === 'Sau cơn bão', 'Opening story missing');
await testPage.locator('#story-next').click();
check(await testPage.locator('#story-title').textContent() === 'Thắp lại hải đăng', 'Lighthouse goal missing');
await testPage.locator('#story-next').click();
check(await testPage.locator('#story-title').textContent() === 'Cầu Gỗ Mưa', 'First mission missing from story');
await testPage.locator('#story-next').click();
await waitMode('walk');
const features = await testPage.evaluate(() => {
  const gl = document.querySelector('#world').getContext('webgl2');
  return { webgl: gl?.getParameter(gl.VERSION), size: [innerWidth, innerHeight],
    visible: document.visibilityState, language: document.documentElement.lang };
});
check(features.visible === 'visible' && features.webgl.includes('2.0'), 'WebGL 2 is not running visibly');
check(features.language === 'vi', 'Expected Vietnamese language');
await next('bridge');
await settle();
await testPage.locator('#listen[data-playing="true"]').waitFor({ state: 'visible', timeout: 8000 });

const measureFrames = () => testPage.evaluate(() => new Promise(resolve => {
  const times = [];
  const frame = time => {
    times.push(time);
    if (times.length < 61) requestAnimationFrame(frame);
    else {
      const diffs = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
      resolve({ fps: Math.round(60000 / (times.at(-1) - times[0])), p95Ms: Math.round(diffs[56]) });
    }
  };
  requestAnimationFrame(frame);
}));
const early = await measureFrames();
await sleep(2000);
const steady = await measureFrames();

const bounds = await Promise.all([piece('supply-0').boundingBox(), piece('slot-7').boundingBox()]);
check(bounds.every(Boolean), 'Missing drag source or destination');
const [source, destination] = bounds.map(r => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 }));
await testPage.mouse.move(source.x, source.y);
await testPage.mouse.down();
await testPage.mouse.move(destination.x, destination.y, { steps: 12 });
await testPage.mouse.up();
const tally = await testPage.locator('#tally').textContent();
check(tally === '6 / 8', 'Bridge drag did not fit the plank: ' + tally);
await sleep(410);
await tap('slot-5');
await tap('slot-6');
await waitMode('solved', 'bridge');
await result('5 + 3 = 8');
check((await save()).next === 1, 'Bridge checkpoint missing');

await next('swap', 'gear');
const gear = globalThis.codexGear || 'lamp';
await action(gear);
await waitMode('bonus');
await tap('use-gear');
await tap('bonus-gem');
await waitMode('walk');
check((await save()).bonus === true && (await save()).gear === gear, 'Equipment route reward missing');

await next('swap');
await tap('swap');
await choice(5);
await waitMode('challenge', 'swap');
await choice(7);
await result('2 + 5 = 5 + 2 = 7');

await next('zero');
await tap('basket-empty');
await choice(6);
await result('6 + 0 = 6');

await next('merge');
for (const g of [0, 1, 2]) await tap('cell-' + g + '-0');
await choice(8);
await result('3 + 2 + 3 = 8');

await next('meals');
for (const i of [0, 2, 4, 5]) await tap('plate-' + i);
await choice(2);
await result('6 − 4 = 2');

await next('apples');
await tap('apple-0');
await tap('apple-5');
await choice(5);
await result('7 − 2 = 5');

await next('candles');
await action('keep');
for (let i = 0; i < 8; i += 1) await tap('candle-' + i);
await choice(0);
await result('8 − 0 = 8   ·   8 − 8 = 0');

await testPage.reload();
check((await testPage.locator('#start').textContent()).includes('Tiếp tục'), 'Resume button missing');
await play();
await waitMode('walk');
check((await save()).next === 7, 'Progress changed after loading');
await testPage.reload();
await testPage.locator('#story-replay').click();
await waitMode('intro');
await testPage.locator('#story-skip').click();
await waitMode('walk');
check((await save()).next === 7, 'Replaying the story changed the checkpoint');

await next('supplies');
for (let pass = 0; pass < 2; pass += 1) {
  for (const i of [5, 4, 6]) await tap('cargo-' + i);
}
await choice(4);
await result('4 + 3 = 7   ·   7 − 3 = 4');

await next('equation');
await tap('digit-0-top');
await action('undo');
await tap('digit-1-middle');
await result('9 − 0 = 9');

await next('squares');
await piece('h4').waitFor({ state: 'visible', timeout: 4000 });
const squareLayout = await testPage.evaluate(() => new Promise((resolve, reject) => {
  const { Sprite, Vector3 } = window.THREE;
  const beforeRender = Sprite.prototype.onBeforeRender;
  const boardLeft = Math.min(...Array.from(document.querySelectorAll('#world-controls button'),
    item => item.getBoundingClientRect().left));
  const characters = new Map();
  const timeout = setTimeout(() => {
    Sprite.prototype.onBeforeRender = beforeRender;
    reject(new Error('Codex or Tí not rendered in Cửa Kho'));
  }, 2500);
  Sprite.prototype.onBeforeRender = function (renderer, scene, camera, ...rest) {
    beforeRender.call(this, renderer, scene, camera, ...rest);
    const size = this.scale.x;
    if (size !== 1.65 && size !== 0.94) return;
    const viewport = renderer.domElement.getBoundingClientRect();
    const point = this.getWorldPosition(new Vector3()).project(camera);
    const center = viewport.left + (point.x + 1) * viewport.width / 2;
    const half = size / 2 * viewport.width / (camera.right - camera.left);
    characters.set(size, { left: center - half, right: center + half });
    if (characters.size !== 2) return;
    clearTimeout(timeout);
    Sprite.prototype.onBeforeRender = beforeRender;
    resolve({ visible: Array.from(characters.values()).every(actor => actor.left >= viewport.left),
      clear: Array.from(characters.values()).every(actor => actor.right < boardLeft) });
  };
}));
check(squareLayout.visible && squareLayout.clear, 'Codex or Tí overlaps the matchsticks or leaves the screen');
await tap('h4');
await action('undo');
await tap('h4');
await tap('h1');
await result('2 hình vuông');

await next('cubes');
await action('spread');
for (const group of [0, 1]) await tap('cube-' + group + '-0');
await action('same');
await result('8 = 8');

await next('dice');
for (let i = 0; i < 3; i += 1) await tap('dice');
await choice(3);
await result('3 mặt');

await next('row');
check(await piece('person-0').locator('.badge').textContent() === 'Nam', 'Boy badge missing');
check(await piece('person-1').locator('.badge').textContent() === 'Nữ', 'Girl badge missing');
check(await piece('person-4').locator('.person-name').textContent() === 'Việt', 'Việt name missing');
await piece('person-1').waitFor({ state: 'visible', timeout: 4000 });
await testPage.evaluate(() => {
  const sound = document.querySelector('#listen');
  const member = document.querySelector('[data-piece="person-1"]');
  member.addEventListener('click', () => {
    const observer = new MutationObserver(() => {
      if (sound.dataset.playing !== 'true') return;
      document.querySelector('#game').dataset.crewVoiceStarted = 'true';
      observer.disconnect();
    });
    observer.observe(sound, { attributes: true, attributeFilter: ['data-playing'] });
  }, { capture: true, once: true });
});
await tap('person-1');
await testPage.locator('#game[data-crew-voice-started="true"]').waitFor({ state: 'attached', timeout: 5000 });
await action('filter');
await piece('person-1').waitFor({ state: 'visible', timeout: 4000 });
const positions = await Promise.all([piece('person-0').boundingBox(), piece('person-1').boundingBox()]);
check(positions[1].y + 20 < positions[0].y, 'Crew did not split into two rows');
await choice(3);
await result('Thứ 3');

await next('beacon');
for (let i = 0; i < 4; i += 1) await tap('dock');
await tap('dock');
for (let i = 0; i < 6; i += 1) await tap('tower');
await waitMode('ending', 'beacon');
await result('6 + 4 = 10');
check((await save()).next === 14, 'Missing completed checkpoint');
await action('visit');
await waitMode('visit');
await action('back-to-bridge');
await action('back-to-beacon');

await testPage.reload();
await play();
await waitMode('ending', 'beacon');
check((await testPage.errors()).length === 0, 'Unexpected browser errors');
console.log({ quests: 14, gear, prologue: true, storyReplay: true, audio: true, drag: true, wrongMoveRecovery: true, resumed: true, replayedEnding: true, ...features, early, steady });
