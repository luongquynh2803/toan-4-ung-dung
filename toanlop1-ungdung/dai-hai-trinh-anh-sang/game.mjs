import { createAudio } from './audio.mjs';
import { lines, story } from './narration.mjs';
import {
  areas,
  calcReward,
  formatAlias,
  HERO_ORDER,
  makeQuest,
  position,
  quests,
  readProgress,
  recruitedAt,
  STORAGE_KEY,
  writeProgress,
} from './quests.mjs';
import { createWorld } from './world.mjs';

const get = id => document.getElementById(id);
const canvas = get('world');
const game = get('game');
const hud = get('hud');
const guide = get('guide');
const dock = get('dock');
const listen = get('listen');
const mute = get('mute');
const aliasBtn = get('alias-toggle');
const splashAliasBtn = get('splash-alias');
const tally = get('tally');
const breakBanner = get('break-banner');
const rewardBadge = get('reward-badge');
const result = get('result');
const cue = get('cue');
const rack = get('actions');
const pieces = get('world-controls');
const splash = get('splash');
const start = get('start');
const storyView = get('story');
const storyNext = get('story-next');
const storySkip = get('story-skip');
const storyReplay = get('story-replay');
const dragCopy = get('drag-copy');
const challengeStatus = get('challenge-status');
const shieldsEl = get('shields');
const bossBar = get('boss-bar');
const bossPips = get('boss-pips');

const HERO_ICONS = {
  mario: '🍄',
  sanji: '🔥',
  zoro: '⚔️',
  pikachu: '⚡',
  franky: '🦾',
  nika: '☀️',
};
const HERO_LABELS = {
  mario: 'Mario',
  sanji: 'Sanji',
  zoro: 'Zoro',
  pikachu: 'Pikachu',
  franky: 'Franky',
  nika: 'Luffy Gear 5',
};

const HINTS = new Set(['bridge', 'equation', 'squares', 'row', 'boss-imu']);
const worldButtons = new Map();
const projected = new WeakMap();
const audio = createAudio(playing => { listen.dataset.playing = String(playing); });

const storage = {
  getItem(k) { return localStorage.getItem(k); },
  setItem(k, v) { localStorage.setItem(k, v); },
};

let aliasMode = localStorage.getItem('bg3d_alias_mode') || 'home';
let progress = readProgress(storage, STORAGE_KEY);
let muted = false;
let mode = 'start';
let quest = null;
let renderedQuest = null;
let renderedIndex = null;
let spoken = 'story-1';
let storyStep = 0;
let armed = null;
let lastFrame = null;
let dragged = null;
let suppressClick = 0;
let bonusStep = 0;
let lastRetry = 0;
let world = null;

function tx(text) {
  return formatAlias(text, aliasMode);
}

function syncAliasUI() {
  const icon = aliasMode === 'home' ? '🏠' : '📹';
  aliasBtn.textContent = icon;
  aliasBtn.title = aliasMode === 'home' ? 'Tên nhân vật: Ở Nhà' : 'Tên nhân vật: Quay YouTube';
  splashAliasBtn.textContent = aliasMode === 'home' ? '🏠 Tên Ở Nhà' : '📹 Quay YouTube';
  get('splash-sub').textContent = tx('Luffy, Mario, Sanji, Zoro, Pikachu & Franky phá bẫy Trùm Imu!');
  get('boss-label').textContent = tx('👑 TRÙM IMU');
  if (mode !== 'start') updateHud();
}

function toggleAlias() {
  aliasMode = aliasMode === 'home' ? 'safe' : 'home';
  localStorage.setItem('bg3d_alias_mode', aliasMode);
  syncAliasUI();
}

function syncDifficultyUI() {
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.diff === progress.difficulty);
  });
}

function setStartLabel() {
  if (progress.next > 0) {
    start.firstChild.nodeValue = 'Tiếp tục ';
    storyReplay.hidden = false;
  } else {
    start.firstChild.nodeValue = 'Ra Khơi ';
    storyReplay.hidden = true;
  }
}

function showContext(healthy) {
  get('device-message').hidden = healthy;
  game.classList.toggle('unavailable', !healthy);
}

try {
  world = createWorld(canvas, projectControls, showContext);
  setStartLabel();
  syncDifficultyUI();
  syncAliasUI();
  world.updateProgress(progress.next, progress.gear, progress.bonus);
  world.focusMarker(0);
} catch (err) {
  console.error(err);
  showContext(false);
}

function setMode(nextMode) {
  mode = nextMode;
  game.dataset.mode = nextMode;
  game.dataset.quest = quests[renderedIndex]?.id || '';
  guide.hidden = !['walk', 'walking'].includes(nextMode);
  challengeStatus.hidden = nextMode !== 'challenge';
}

function updateHud() {
  const curIdx = renderedIndex !== null ? renderedIndex : Math.min(progress.next, quests.length - 1);
  const q = quests[curIdx] || quests[quests.length - 1];
  const area = areas[q.area];
  get('area-badge').textContent = `Đảo ${q.area + 1} ${progress.difficulty === 'king' ? '🔥' : '🌟'}`;
  get('place-name').textContent = tx(mode === 'ending' ? 'Hải Đăng Mặt Trời' : q.title);

  const meter = get('progress');
  meter.setAttribute('aria-label', `${progress.next} trên ${quests.length} nhiệm vụ`);
  const dots = areas.map((a, i) => {
    const dot = document.createElement('span');
    dot.title = tx(a.name);
    if (i < q.area || progress.next === quests.length) dot.classList.add('filled');
    else if (i === q.area) dot.classList.add('current');
    return dot;
  });
  meter.replaceChildren(...dots);

  const recruited = new Set(recruitedAt(progress.next));
  const crewBar = get('crew-bar');
  crewBar.replaceChildren(...HERO_ORDER.map(hId => {
    const chip = document.createElement('span');
    chip.className = 'crew-chip' + (recruited.has(hId) ? ' joined' : '');
    chip.textContent = HERO_ICONS[hId];
    chip.title = tx(HERO_LABELS[hId]);
    return chip;
  }));

  get('star-count').textContent = '⭐ ' + progress.stars;
  get('coin-count').textContent = '🪙 ' + progress.coins;
}

function save() {
  try {
    writeProgress(storage, progress, STORAGE_KEY);
  } catch {}
  world.updateProgress(progress.next, progress.gear, progress.bonus);
  updateHud();
}

function setCue(text = '') {
  cue.textContent = tx(text);
}

function setBreakBanner(text = '') {
  breakBanner.hidden = !text;
  breakBanner.textContent = tx(text);
}

function displayResult(text = '', reward = null) {
  result.hidden = !text;
  result.textContent = tx(text);
  rewardBadge.hidden = !reward;
  if (reward) {
    rewardBadge.textContent = `${'⭐'.repeat(reward.stars)}   +${reward.coins} 🪙`;
  }
}

function setTally(text = '') {
  tally.hidden = !text;
  tally.textContent = tx(text);
}

function say(id, remember = true) {
  if (remember) spoken = id;
  if (aliasMode === 'safe' && lines[id]) {
    void audio.speak(id, null, tx(lines[id]));
  } else {
    void audio.speak(id);
  }
}

function updateChallengeStatus(model) {
  if (!quest || mode !== 'challenge') return;
  shieldsEl.replaceChildren(...[1, 2, 3].map(n => {
    const s = document.createElement('span');
    s.textContent = '⭐';
    if (n > quest.shields) s.classList.add('lost');
    return s;
  }));

  if (model.bossMaxHp) {
    bossBar.hidden = false;
    bossPips.replaceChildren(...Array.from({ length: model.bossMaxHp }, (_, i) => {
      const pip = document.createElement('span');
      pip.className = 'boss-pip' + (i >= model.bossHp ? ' broken' : '');
      return pip;
    }));
  } else {
    bossBar.hidden = true;
  }
}

function updateActions(actions) {
  const focusedId = document.activeElement?.dataset?.action;
  rack.replaceChildren(...actions.map(({ id, label, primary, breakBtn }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'action'
      + (primary ? ' primary' : '')
      + (breakBtn ? ' break-btn' : '')
      + (id.startsWith('number-') || id.startsWith('cmp-') ? ' number' : '');
    btn.dataset.action = id;
    btn.textContent = tx(label);
    btn.addEventListener('click', () => activate(id));
    return btn;
  }));
  if (focusedId && !rack.contains(document.activeElement)) {
    const rep = Array.from(rack.children).find(b => b.dataset.action === focusedId);
    if (rep && game.matches(':focus-within')) rep.focus({ preventScroll: true });
  }
}

function setItems(items, enabled = true) {
  const focusedId = document.activeElement?.dataset?.piece;
  pieces.replaceChildren();
  worldButtons.clear();
  for (const item of items) {
    const canTouch = enabled && item.label;
    if (!canTouch && !item.badge) continue;
    const btn = document.createElement(canTouch ? 'button' : 'div');
    btn.className = 'world-piece';
    btn.dataset.piece = item.id;
    if (item.group) btn.dataset.group = item.group;
    btn.style.visibility = 'hidden';
    if (canTouch) {
      btn.type = 'button';
      btn.setAttribute('aria-label', tx(item.label));
      if (item.drag) btn.dataset.drag = 'true';
      if (item.highlight) btn.dataset.hint = 'true';
      if (armed === item.id) btn.dataset.selected = 'true';
      btn.addEventListener('click', () => {
        if (performance.now() < suppressClick) return;
        if (armed && armed !== item.id && !item.drag) activate(armed, item.id);
        else activate(item.id);
      });
      if (item.drag) btn.addEventListener('pointerdown', ev => grip(ev, item));
    }
    if (item.badge) {
      const b = document.createElement('span');
      b.className = 'badge';
      b.textContent = tx(item.badge);
      b.setAttribute('aria-hidden', 'true');
      btn.append(b);
    }
    if (item.name) {
      const n = document.createElement('span');
      n.className = 'person-name';
      n.textContent = item.name;
      n.setAttribute('aria-hidden', 'true');
      btn.append(n);
    }
    pieces.append(btn);
    worldButtons.set(item.id, btn);
    if (focusedId === item.id && canTouch) btn.dataset.restoreFocus = 'true';
  }
}

function projectControls(frame) {
  lastFrame = frame;
  const place = (el, x, y, w, h) => {
    const px = Math.round(x);
    const py = Math.round(y);
    const cur = projected.get(el);
    if (cur?.x === px && cur?.y === py && cur?.w === w && cur?.h === h) return;
    if (!cur || cur.x !== px || cur.y !== py) {
      const offset = el === guide ? '-50%, -62%' : '-50%, -50%';
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(${offset})`;
    }
    if (w !== undefined && cur?.w !== w) el.style.width = w + 'px';
    if (h !== undefined && cur?.h !== h) el.style.height = h + 'px';
    projected.set(el, { x: px, y: py, w, h });
  };
  if (!guide.hidden) {
    place(guide, ...frame.guide);
    const vis = frame.motion ? 'hidden' : 'visible';
    if (guide.style.visibility !== vis) guide.style.visibility = vis;
  }
  if (!frame.boardReady) return;
  for (const [id, el] of worldButtons) {
    const pt = frame.props.get(id);
    if (!pt) continue;
    const isStick = /^digit-|^[hv][0-5]$/.test(id);
    place(
      el,
      ...frame.point(pt.x, pt.y, pt.z),
      Math.max(isStick ? 26 : 46, Math.round(pt.w * frame.unit)),
      Math.max(isStick ? 24 : 46, Math.round(pt.h * frame.unit)),
    );
    if (el.style.visibility !== 'visible') el.style.visibility = 'visible';
    if (el.dataset.restoreFocus) {
      delete el.dataset.restoreFocus;
      el.focus({ preventScroll: true });
    }
  }
}

function drawQuest(extras = null) {
  const model = extras || quest.view();
  world.paint(model, renderedIndex);
  setItems(model.items, mode !== 'solved' && mode !== 'ending');
  setTally(mode === 'solved' || mode === 'ending' ? '' : model.tally || '');
  setBreakBanner(mode === 'challenge' ? model.breakText || '' : '');
  if (mode === 'challenge') {
    updateChallengeStatus(model);
    updateActions(model.controls || []);
  }
}

function markerPosition() {
  if (progress.next === 1 && !progress.gear) return 9.2;
  return progress.next === 0 ? -3.4 : position(Math.min(progress.next, quests.length - 1));
}

function freeWalk() {
  renderedIndex = null;
  renderedQuest = null;
  quest = null;
  armed = null;
  setMode('walk');
  world.paint(null, -1);
  world.showBridge();
  world.focusMarker(progress.next, progress.next === 1 && !progress.gear ? 'gear' : 'next');
  setItems([]);
  setTally();
  setBreakBanner();
  displayResult();
  setCue();
  updateActions([{ id: 'next', label: progress.next === 0 ? 'Theo Rô-bốt ▶' : 'Đi tiếp ▶', primary: true }]);
  updateHud();
}

function walkToQuest() {
  if (mode !== 'walk' || progress.next >= quests.length) return;
  const choosingGear = progress.next === 1 && !progress.gear;
  setMode('walking');
  updateActions([]);
  world.approachBoard(markerPosition(), { bridge: progress.next === 0, gear: choosingGear }, () => {
    if (choosingGear) openGear();
    else openQuest();
  });
}

function openQuest() {
  renderedIndex = progress.next;
  renderedQuest = quests[renderedIndex];
  quest = makeQuest(renderedQuest.id, progress.difficulty);
  armed = null;
  setMode('challenge');
  updateHud();
  setCue(renderedQuest.shortCue);
  displayResult();
  drawQuest();
  say(renderedQuest.id);
}

function openGear() {
  renderedIndex = 1;
  renderedQuest = null;
  setMode('gear');
  updateHud();
  get('place-name').textContent = 'Xưởng Bảo Vật';
  setCue('Chọn 1 bảo vật đi theo suốt 5 hòn đảo!');
  setBreakBanner();
  drawQuest({
    origin: 9.2,
    focus: [9.2, 0.55, 0.3],
    gearView: true,
    items: [
      { id: 'compass', kind: 'gear-compass', x: -2.0, z: 0.25, label: 'Kính Soi Nami', badge: '🧭 Kính Nami', highlight: true },
      { id: 'glove', kind: 'gear-glove', x: 2.0, z: 0.25, label: 'Găng Cao Su Luffy', badge: '🦾 Găng Luffy', highlight: true },
    ],
  });
  updateActions([
    { id: 'compass', label: '🧭 Kính Soi Nami', primary: true },
    { id: 'glove', label: '🦾 Găng Cao Su Luffy' },
  ]);
  say('gear');
}

function openBonus() {
  setMode('bonus');
  const isCompass = progress.gear === 'compass';
  const items = bonusStep === 0
    ? [{
      id: 'use-gear',
      kind: isCompass ? 'gear-compass' : 'basket',
      x: isCompass ? -2.0 : 2.3,
      z: 0.35,
      label: isCompass ? 'Soi bụi cây' : 'Kéo giỏ báu vật',
      highlight: true,
      drag: !isCompass,
    }]
    : [{
      id: 'bonus-gem',
      kind: 'chest',
      x: -0.9,
      z: 0.35,
      label: 'Mở Rương Ngọc',
      badge: '💎 +100🪙',
      highlight: true,
    }];
  drawQuest({
    origin: 9.2,
    focus: [9.2, 0.55, 0.3],
    gearView: true,
    bonusPath: isCompass ? 'compass' : 'glove',
    items,
  });
  updateActions([{ id: 'next', label: 'Đi tiếp ▶', primary: true }]);
  if (bonusStep === 0) say(progress.gear);
}

function complete() {
  const qDef = renderedQuest;
  const reward = calcReward(quest.shields, progress.gear);
  progress.next += 1;
  progress.stars += reward.stars;
  progress.coins += reward.coins;
  save();

  setMode('solved');
  drawQuest();
  displayResult(quest.result, reward);
  setBreakBanner();
  setCue(qDef.recruit ? `🎉 ${HERO_LABELS[qDef.recruit]} đã gia nhập đội hình!` : '');

  if (qDef.recruit) {
    world.triggerSkill(qDef.recruit);
    audio.heroSfx(qDef.recruit);
  } else {
    audio.tone('complete');
  }

  game.dataset.flash = 'true';
  window.setTimeout(() => delete game.dataset.flash, 700);

  if (qDef.id === 'boss-imu') {
    endAdventure(true);
    return;
  }

  if (qDef.recruit) say('recruit-' + qDef.recruit);
  else if (qDef.id === 'bridge') say('bridge-done');
  else say('done');

  updateActions([{ id: 'next', label: 'Đi tiếp ▶', primary: true }]);
}

function endAdventure(fresh) {
  renderedIndex = quests.length - 1;
  setMode('ending');
  world.focusMarker(renderedIndex, 'end');
  world.triggerSkill('nika');
  updateHud();
  if (!fresh) {
    world.resetHero(position(renderedIndex) - 2.6, 2.0);
    world.showBridge();
    setItems([]);
    setTally();
    setBreakBanner();
  }
  displayResult(fresh ? quest.result : '🏆 VUA HẢI TẶC TOÁN LỚP 1!');
  setCue('Lễ hội Mặt Trời bắt đầu! Cả 6 anh hùng đã tụ họp!');
  say('end');
  updateActions([{ id: 'visit', label: 'Dạo 5 Hòn Đảo ▶', primary: true }]);
}

function visit() {
  renderedIndex = null;
  quest = null;
  setMode('visit');
  world.paint(null, -1);
  world.showBridge();
  world.focusMarker(quests.length - 1, 'end');
  setTally();
  setBreakBanner();
  setItems([]);
  displayResult();
  setCue('Chạm mặt đất để dạo đảo hoặc bấm xem Tuyệt Chiêu 3D!');
  updateActions([
    { id: 'skill-nika', label: '☀️ Nika' },
    { id: 'skill-mario', label: '🍄 Mario' },
    { id: 'skill-sanji', label: '🔥 Sanji' },
    { id: 'skill-zoro', label: '⚔️ Zoro' },
    { id: 'back-to-bridge', label: 'Về Đảo 1' },
  ]);
}

function nextStep() {
  if (mode === 'solved' || mode === 'bonus') freeWalk();
  walkToQuest();
}

function activate(id, target = null) {
  audio.unlock();
  if (id === 'next') { nextStep(); return; }
  if (id === 'visit' && mode === 'ending') { visit(); return; }
  if (mode === 'visit') {
    if (id.startsWith('skill-')) {
      const h = id.slice(6);
      world.triggerSkill(h);
      audio.heroSfx(h);
      return;
    }
    if (id === 'back-to-bridge') {
      world.resetHero(-4.2, 1.45);
      updateActions([
        { id: 'skill-nika', label: '☀️ Nika' },
        { id: 'skill-mario', label: '🍄 Mario' },
        { id: 'skill-zoro', label: '⚔️ Zoro' },
        { id: 'back-to-beacon', label: 'Về Hải Đăng' },
      ]);
      return;
    }
    if (id === 'back-to-beacon') {
      world.resetHero(position(quests.length - 1) - 2.6, 2.0);
      visit();
      return;
    }
  }

  if (mode === 'gear' && (id === 'compass' || id === 'glove')) {
    progress.gear = id;
    save();
    audio.tone('place');
    bonusStep = 0;
    openBonus();
    return;
  }

  if (mode === 'bonus') {
    if (id === 'use-gear' && bonusStep === 0) {
      bonusStep = 1;
      audio.tone('place');
      openBonus();
    } else if (id === 'bonus-gem' && bonusStep === 1) {
      progress.bonus = true;
      progress.coins += 100;
      progress.stars += 1;
      save();
      say('bonus');
      audio.tone('complete');
      freeWalk();
    }
    return;
  }

  if (mode !== 'challenge') return;
  const feedback = quest.act(id, target);
  const code = renderedQuest.id;

  if (feedback === 'selected') {
    const prev = armed;
    armed = armed === id ? null : id;
    if (worldButtons.get(prev)) delete worldButtons.get(prev).dataset.selected;
    if (armed) worldButtons.get(armed).dataset.selected = 'true';
    audio.tone('step');
    return;
  }
  armed = null;

  if (feedback === 'complete') { complete(); return; }
  if (feedback.startsWith('voice-')) { say(feedback.slice(6), false); return; }

  drawQuest();

  if (feedback === 'boss-hit') {
    audio.tone('boss-hit');
    world.triggerBreakShake();
    if (code === 'boss-zero') {
      world.triggerSkill('mario');
      say('boss-zero-hit');
    } else if (code === 'boss-imu') {
      if (quest.phase === 1) {
        world.triggerSkill('mario');
        say('boss-imu-phase1');
      } else {
        world.triggerSkill('zoro');
        say('boss-imu-phase2');
      }
    }
    return;
  }

  if (feedback.startsWith('break-')) {
    audio.tone('break');
    world.triggerBreakShake();
    say(feedback, false);
    return;
  }

  if (feedback === 'prompt') {
    if (code === 'candles') {
      if (quest.phase === 1) say('candles-prompt-1');
      else if (quest.phase === 2) say('candles-prompt-2');
      else {
        const subCount = quest.view().tally;
        if (subCount.includes('Đợt 1')) say('candles-prompt-3');
        else if (subCount.includes('Thổi tiếp')) say('candles-prompt-3b');
        else say('candles-prompt-3c');
      }
    } else if (code === 'supplies') {
      say(quest.view().controls.length ? 'supplies-prompt-2' : 'supplies-prompt-1');
    } else if (code === 'dice') {
      say('dice-prompt-' + quest.phase);
    } else if (code === 'boss-imu') {
      say('boss-imu-phase1b');
    } else {
      say(code + '-prompt');
    }
  } else if (feedback === 'retry') {
    audio.tone('retry');
    if (performance.now() - lastRetry > 1500 || lastRetry === 0) {
      say(HINTS.has(code) ? code + '-hint' : 'retry', false);
      lastRetry = performance.now();
    }
  } else if (feedback.startsWith('count-')) {
    say(feedback, false);
  } else {
    audio.tone(target || code === 'bridge' ? 'place' : 'step');
  }
}

function grip(ev, item) {
  if (!ev.isPrimary || ev.button !== 0) return;
  dragged = { id: ev.pointerId, item, startX: ev.clientX, startY: ev.clientY, held: false };
}

function moveDrag(ev) {
  if (ev.pointerId !== dragged?.id) return;
  const dist = Math.hypot(ev.clientX - dragged.startX, ev.clientY - dragged.startY);
  if (!dragged.held && dist <= 10) return;
  dragged.held = true;
  dragCopy.hidden = false;
  dragCopy.dataset.kind = dragged.item.kind;
  dragCopy.style.left = ev.clientX + 'px';
  dragCopy.style.top = ev.clientY + 'px';
}

function endDrag(ev, canceled = false) {
  if (ev.pointerId !== dragged?.id) return;
  const { held, item } = dragged;
  dragged = null;
  dragCopy.hidden = true;
  if (!held) return;
  suppressClick = performance.now() + 380;
  if (canceled) return;

  let target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-piece]')?.dataset.piece;
  if (!target && lastFrame) {
    let best = 68;
    for (const [pid, pt] of lastFrame.props) {
      if (pid === item.id) continue;
      const [px, py] = lastFrame.point(pt.x, pt.y, pt.z);
      const d = Math.hypot(px - ev.clientX, py - ev.clientY);
      if (d < best) {
        target = pid;
        best = d;
      }
    }
  }
  if (target && target !== item.id) activate(item.id, target);
  else if (mode === 'bonus' && item.id === 'use-gear') activate(item.id);
  else audio.tone('retry');
}

function startSession() {
  audio.unlock();
  splash.hidden = true;
  hud.hidden = false;
  audio.warm(['story-1', 'story-2', 'story-3', 'bridge', 'done', 'retry']);
}

function enterAdventure() {
  dock.hidden = false;
  if (progress.next === quests.length) {
    endAdventure(false);
    return;
  }
  if (progress.next) world.resetHero(Math.max(7.2, markerPosition() - 6.8));
  freeWalk();
  if (progress.next) say('resume');
  else spoken = story[story.length - 1].clip;
}

function readStoryStep() {
  const cur = storyStep;
  void audio.speak(story[cur].clip, () => {
    if (mode === 'intro' && storyStep === cur && cur < story.length - 1) showStoryStep(cur + 1);
  });
}

function showStoryStep(idx) {
  storyStep = idx;
  const { clip, title, caption } = story[idx];
  const last = idx === story.length - 1;
  storyView.dataset.clip = clip;
  get('story-title').textContent = tx(title);
  get('story-caption').textContent = tx(caption);
  storyNext.textContent = last ? (progress.next ? 'Tiếp tục ▶' : 'Vào Đảo Nấm ▶') : 'Tiếp ▶';
  storySkip.hidden = last;
  world.showStory(idx);
  readStoryStep();
}

function openStory() {
  startSession();
  setMode('intro');
  storyView.hidden = false;
  showStoryStep(0);
  storyNext.focus({ preventScroll: true });
}

function leaveStory() {
  if (mode !== 'intro') return;
  audio.stop();
  storyView.hidden = true;
  world.showStory(null);
  enterAdventure();
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    progress.difficulty = btn.dataset.diff === 'king' ? 'king' : 'normal';
    syncDifficultyUI();
    if (progress.next > 0) save();
  });
});

start.addEventListener('click', () => {
  if (!world) return;
  if (!progress.next) { openStory(); return; }
  startSession();
  enterAdventure();
});
storyReplay.addEventListener('click', () => { if (world) openStory(); });
storyNext.addEventListener('click', () => {
  if (mode !== 'intro') return;
  if (storyStep === story.length - 1) { leaveStory(); return; }
  audio.unlock();
  showStoryStep(storyStep + 1);
});
storySkip.addEventListener('click', leaveStory);

canvas.addEventListener('pointerup', ev => {
  if (!['walk', 'visit', 'solved'].includes(mode) || ev.button !== 0 || !ev.isPrimary || dragged) return;
  const pt = world.worldPoint(ev.clientX, ev.clientY);
  if (!pt) return;
  if (mode === 'walk' && pt.x >= markerPosition() - 1.2 && Math.abs(pt.z) < 4.0) {
    walkToQuest();
  } else {
    const limit = mode === 'visit' ? position(quests.length - 1) + 5.2 : markerPosition() - 0.8;
    const x = Math.min(limit, Math.max(-10.8, pt.x));
    const z = x < 6.4 && x > -2.1 ? 0 : Math.max(-3.0, Math.min(3.8, pt.z));
    if (mode !== 'solved' || progress.next === 1) world.travel(x, z);
  }
});

canvas.addEventListener('contextmenu', ev => ev.preventDefault());
document.addEventListener('pointermove', moveDrag);
document.addEventListener('pointerup', ev => endDrag(ev));
document.addEventListener('pointercancel', ev => endDrag(ev, true));
guide.addEventListener('click', () => { audio.unlock(); walkToQuest(); });
aliasBtn.addEventListener('click', toggleAlias);
splashAliasBtn.addEventListener('click', toggleAlias);

listen.addEventListener('click', () => {
  audio.unlock();
  if (muted) {
    muted = false;
    audio.setMuted(false);
    updateMute();
  }
  if (mode === 'intro') readStoryStep();
  else say(spoken, false);
});

mute.addEventListener('click', () => {
  audio.unlock();
  muted = !muted;
  audio.setMuted(muted);
  updateMute();
  if (!muted && mode === 'intro') readStoryStep();
  else if (!muted) say(spoken, false);
});

get('reload').addEventListener('click', () => location.reload());
document.addEventListener('visibilitychange', () => { if (document.hidden) audio.stop(); });

function updateMute() {
  const label = muted ? 'Bật tiếng' : 'Tắt tiếng';
  mute.setAttribute('aria-label', label);
  mute.setAttribute('aria-pressed', String(muted));
  mute.title = label;
}
