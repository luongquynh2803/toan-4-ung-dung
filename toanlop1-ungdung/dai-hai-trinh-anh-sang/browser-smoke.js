// Automated WebGL2 E2E smoke test for Đại Hải Trình Ánh Sáng (run via cmux browser repl)
const testPage = globalThis.dhtTestTab ? await tabs.use(globalThis.dhtTestTab) : page;
const gearChoice = globalThis.dhtGear || 'compass';
const diffChoice = globalThis.dhtDifficulty || 'normal';
const shotDir = globalThis.dhtShotDir || '';
const key = 'dai-hai-trinh-anh-sang-progress-v1';

const check = (cond, msg) => {
  if (!cond) throw new Error(msg);
};
const play = () => testPage.locator('#start').click();
const action = id => testPage.locator(`[data-action="${id}"]`).click({ timeout: 9000 });
const choice = n => action('number-' + n);
const piece = id => testPage.locator(`button[data-piece="${id}"]`);
const tap = id => piece(id).click({ timeout: 9000 });
const waitMode = async (m, q = null) => {
  const sel = `#game[data-mode="${m}"]` + (q ? `[data-quest="${q}"]` : '');
  await testPage.locator(sel).waitFor({ state: 'attached', timeout: 14000 });
};
const next = async (qId, expectedMode = 'challenge') => {
  await action('next');
  await waitMode(expectedMode, qId);
};
const save = () => testPage.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
const shoot = async name => {
  if (!shotDir) return;
  fs.mkdirSync(shotDir, { recursive: true });
  await sleep(450);
  const outPath = `${shotDir}/${name}.png`;
  if (typeof testPage.screenshot === 'function') {
    await testPage.screenshot({ path: outPath });
  } else {
    const img = await screenshot(testPage);
    if (Buffer.isBuffer(img)) fs.writeFileSync(outPath, img);
  }
};

await testPage.bringToFront();
await testPage.goto('http://localhost:8081/');
await testPage.locator('.dht-card').click();
await testPage.locator('#start').waitFor({ state: 'visible', timeout: 10000 });

await testPage.evaluate(k => localStorage.removeItem(k), key);
await testPage.reload();
await testPage.locator('#start').waitFor({ state: 'visible', timeout: 10000 });

if (diffChoice === 'king') {
  await testPage.locator('#mode-king').click();
}
await shoot('01-title');

await play();
await waitMode('intro');
check((await testPage.locator('#story-title').textContent()).includes('Bão Số 0'), 'Story 1 title missing');
await testPage.locator('#story-next').click();
check((await testPage.locator('#story-title').textContent()).includes('Luffy'), 'Story 2 title missing');
await testPage.locator('#story-next').click();
check((await testPage.locator('#story-title').textContent()).includes('Đảo Nấm'), 'Story 3 title missing');
await testPage.locator('#story-next').click();
await waitMode('walk');

const features = await testPage.evaluate(() => {
  const gl = document.querySelector('#world').getContext('webgl2');
  return {
    webgl: gl?.getParameter(gl.VERSION),
    size: [innerWidth, innerHeight],
    visible: document.visibilityState,
    lang: document.documentElement.lang,
  };
});
check(features.visible === 'visible' && features.webgl && features.webgl.includes('2.0'), 'WebGL 2 not active');
check(features.lang === 'vi', 'Expected lang="vi"');

// Quest 1: Bridge (Drag & drop test + FPS measurement)
await next('bridge');
await piece('supply-0').waitFor({ state: 'visible', timeout: 10000 });
await piece('slot-7').waitFor({ state: 'visible', timeout: 10000 });
await shoot('02-bridge-mario');

// Verify touch-target ergonomics on HUD & primary buttons
const touchAudit = await testPage.evaluate(() => {
  const btns = Array.from(document.querySelectorAll('#hud button, #hud a, #dock button')).filter(el => el.offsetParent !== null);
  return btns.map(el => {
    const r = el.getBoundingClientRect();
    return { id: el.id || el.dataset.action || el.className, w: Math.round(r.width), h: Math.round(r.height) };
  });
});
check(touchAudit.every(b => b.w >= 44 && b.h >= 44), 'Touch button smaller than 44px: ' + JSON.stringify(touchAudit));

const measureFps = () => testPage.evaluate(() => new Promise(resolve => {
  const times = [];
  const tick = now => {
    times.push(now);
    if (times.length < 61) requestAnimationFrame(tick);
    else {
      const diffs = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
      resolve({ fps: Math.round(60000 / (times.at(-1) - times[0])), p95Ms: Math.round(diffs[56]) });
    }
  };
  requestAnimationFrame(tick);
}));
const fpsEarly = await measureFps();
await sleep(1200);
const fpsSteady = await measureFps();

// Perform real mouse drag-and-drop for supply-0 -> slot-7
const dragBounds = await Promise.all([piece('supply-0').boundingBox(), piece('slot-7').boundingBox()]);
check(dragBounds.every(Boolean), 'Missing drag source or slot-7');
const [src, dst] = dragBounds.map(r => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 }));
await testPage.mouse.move(src.x, src.y);
await testPage.mouse.down();
await testPage.mouse.move(dst.x, dst.y, { steps: 12 });
await testPage.mouse.up();
await sleep(420);
if (diffChoice === 'king') await tap('slot-4');
await tap('slot-5');
await tap('slot-6');
await waitMode('solved', 'bridge');
check((await save()).next === 1, 'Bridge checkpoint missing');

// Relic Workshop (Compass or Glove)
await next('missing', 'gear');
await action(gearChoice);
await waitMode('bonus');
await tap('use-gear');
await tap('bonus-gem');
await waitMode('walk');
check((await save()).bonus === true && (await save()).gear === gearChoice, 'Relic bonus not saved');

// Quest 2: Missing tray + Break Mode overflow check
await next('missing');
const addTimes = diffChoice === 'king' ? 5 : 4;
for (let i = 0; i < addTimes; i += 1) await action('add-one');
await action('try-overflow');
check((await testPage.locator('#break-banner').textContent()).includes('tràn'), 'Overflow Break Mode banner missing');
await choice(addTimes);
await waitMode('solved', 'missing');

// Quest 3: Swap turntable
await next('swap');
await tap('swap');
await choice(diffChoice === 'king' ? 9 : 7);
await waitMode('solved', 'swap');

// Quest 4: Mini-Boss Imu (Zero trap + Plus trap -> Mario recruited!)
await next('boss-zero');
await tap('basket-empty');
await choice(0); // Trigger zero Break Trap intentionally
check((await testPage.locator('#break-banner').textContent()).includes('Bẫy'), 'Zero break trap missing');
await choice(diffChoice === 'king' ? 7 : 6);
await choice(diffChoice === 'king' ? 7 : 6); // Trigger plus-vs-minus Break Trap intentionally
check((await testPage.locator('#break-banner').textContent()).includes('CỘNG'), 'Plus break trap missing');
await choice(diffChoice === 'king' ? 9 : 8);
await waitMode('solved', 'boss-zero');

// Quest 5: Meals
await next('meals');
for (const p of [0, 1, 2, 3]) await tap('plate-' + p);
await choice(diffChoice === 'king' ? 3 : 2);
await waitMode('solved', 'meals');

// Quest 6: Apples + Overpick gentle T-Rex warning
await next('apples');
const pickCount = diffChoice === 'king' ? 3 : 2;
for (let i = 0; i < pickCount; i += 1) await tap('apple-' + i);
await tap('apple-5'); // Overpick warning
check((await testPage.locator('#break-banner').textContent()).includes('Khủng Long'), 'Overpick warning missing');
await choice(diffChoice === 'king' ? 6 : 5);
await waitMode('solved', 'apples');

// Quest 7: Candles (8-0, 8-8, 6-1-2)
await next('candles');
await action('keep');
for (let i = 0; i < 8; i += 1) await tap('candle-' + i);
await choice(0);
for (let i = 0; i < 3; i += 1) await tap('sub-candle-' + i);
await choice(3);
await waitMode('solved', 'candles');

// Mid-run reload checkpoint verification!
await testPage.reload();
check((await testPage.locator('#start').textContent()).includes('Tiếp tục'), 'Resume button missing after reload');
await play();
await waitMode('walk');
check((await save()).next === 7, 'Expected checkpoint next=7 after reload');

// Quest 8: Supplies (Sanji recruited!)
await next('supplies');
const startIdx = diffChoice === 'king' ? 5 : 4;
const delta = diffChoice === 'king' ? 4 : 3;
for (let pass = 0; pass < 2; pass += 1) {
  for (let i = startIdx; i < startIdx + delta; i += 1) await tap('cargo-' + i);
}
await choice(startIdx);
await waitMode('solved', 'supplies');

// Quest 9: Rocket 3-stage
await next('rocket');
for (const g of [0, 1, 2]) await tap(`cell-${g}-0`);
await choice(diffChoice === 'king' ? 10 : 8);
await waitMode('solved', 'rocket');

// Quest 10: Shapes + Break Mode Parallelogram
await next('shapes');
await tap('panel-para');
check((await testPage.locator('#break-banner').textContent()).includes('nghiêng'), 'Shape break warning missing');
await tap('panel-rect');
if (diffChoice === 'king') await tap('panel-sq45');
await waitMode('solved', 'shapes');

// Quest 11: Equation 9 - 8 = 9
await next('equation');
await tap('digit-0-top');
await action('undo');
await tap('digit-1-middle');
await waitMode('solved', 'equation');

// Quest 12: Squares 2x2 (Zoro recruited!)
await next('squares');
await piece('h0').waitFor({ state: 'visible', timeout: 10000 });
await shoot('03-wano-zoro-squares');
await tap('h0');
await action('undo');
await tap('h0');
await tap('h5');
await waitMode('solved', 'squares');

// Quest 13: Cubes 8 = 8
await next('cubes');
await action('spread');
await piece('cube-0-0').waitFor({ state: 'visible', timeout: 10000 });
await tap('cube-0-0');
await tap('cube-1-0');
await action('same');
await waitMode('solved', 'cubes');

// Quest 14: Dice 3 faces (Top=5, Front=6, Right=4 -> Pikachu recruited!)
await next('dice');
await piece('dice').waitFor({ state: 'visible', timeout: 10000 });
await tap('dice');
await choice(5);
await choice(6);
await choice(4);
await waitMode('solved', 'dice');

// Quest 15: Crew Row & Việt (Franky recruited!)
await next('row');
await piece('person-4').waitFor({ state: 'visible', timeout: 10000 });
check((await piece('person-4').locator('.person-name').textContent()) === 'Việt', 'Việt name tag missing');
await action('filter');
await choice(3);
await waitMode('solved', 'row');

// Quest 16: Final Boss Imu (3 Phases -> Luffy Gear 5 Nika!)
await next('boss-imu');
await sleep(650);
await shoot('04-boss-imu');
await action('cmp-gt');
if (diffChoice === 'king') await action('cmp-eq');
await choice(5);
await choice(3);
await piece('dock').waitFor({ state: 'visible', timeout: 10000 });
for (let i = 0; i < 4; i += 1) await tap('dock');
for (let i = 0; i < 6; i += 1) await tap('tower');
await waitMode('ending', 'boss-imu');
await shoot('05-festival-ending');

check((await save()).next === 16, 'Expected next=16 after defeating Boss Imu');
await action('visit');
await waitMode('visit');
await action('skill-zoro');
await action('back-to-bridge');
await action('back-to-beacon');

await testPage.reload();
await play();
await waitMode('ending', 'boss-imu');

const errs = await testPage.errors();
const consoleErrs = typeof testPage.consoleMessages === 'function'
  ? (await testPage.consoleMessages({ level: 'error' }))
  : [];
check(errs.length === 0, 'Unexpected page errors: ' + JSON.stringify(errs));
check(consoleErrs.length === 0, 'Unexpected console errors: ' + JSON.stringify(consoleErrs));

console.log({
  quests: 16,
  difficulty: diffChoice,
  gear: gearChoice,
  dragVerified: true,
  breakModesVerified: ['overflow', 'zero', 'plus', 'overpick', 'shape'],
  reloadedMidRun: true,
  bossDefeated: true,
  freeExploreVerified: true,
  touchButtonsChecked: touchAudit.length,
  ...features,
  fpsEarly,
  fpsSteady,
});
