import { createAudio } from './audio.mjs';
import { story } from './narration.mjs';
import { areaNames, makeQuest, position, quests, readProgress } from './quests.mjs';
import { createWorld } from './world.mjs';

const get = id => document.getElementById(id);
const canvas = get('world');
const game = get('game');
const hud = get('hud');
const guide = get('guide');
const dock = get('dock');
const listen = get('listen');
const mute = get('mute');
const tally = get('tally');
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
const storageKey = 'codex-quan-dao-mat-mau-progress-v1';
const shortCues = {
  bridge: 'Đặt ván', swap: 'Đổi chỗ', zero: 'Đổ giỏ', merge: 'Ghép pin',
  meals: 'Chia phần', apples: 'Hái táo', candles: 'Nhìn nến', supplies: 'Xếp kiện',
  equation: 'Rút một que', squares: 'Rút hai que', cubes: 'Tách khối',
  dice: 'Xem các mặt', row: '', beacon: 'Chia ánh sáng',
};
const promptCues = {
  swap: 'Tất cả?', zero: 'Tất cả?', merge: 'Tất cả?', meals: 'Thiếu mấy?',
  apples: 'Còn mấy?', candles: 'Còn mấy?', cubes: 'Đếm khối', dice: 'Mấy mặt?',
};
const hints = new Set(['bridge', 'equation', 'squares', 'row', 'beacon']);
const clipPrompts = new Set(['swap', 'zero', 'merge', 'meals', 'apples', 'candles', 'cubes', 'dice']);
const worldButtons = new Map();
const projected = new WeakMap();
const audio = createAudio(playing => { listen.dataset.playing = String(playing); });
const storage = {
  getItem(key) { return localStorage.getItem(key); },
  setItem(key, value) { localStorage.setItem(key, value); },
};

let progress = readProgress(storage, storageKey);
let muted = false;
let mode = 'start';
let quest = null;
let renderedQuest = null;
let renderedIndex = null;
let spoken = 'start';
let storyStep = 0;
let armed = null;
let lastFrame = null;
let dragged = null;
let suppressClick = 0;
let bonusStep = 0;
let lastRetry = 0;
let afterSaveLabel = '';
let world;

try {
  world = createWorld(canvas, projectControls, showContext);
  setStartLabel();
  world.updateProgress(progress.next, progress.gear, progress.bonus);
  world.focusMarker(0);
} catch (error) {
  console.error(error);
  showContext(false);
}

function setStartLabel() {
  if (progress.next > 0) {
    start.firstChild.nodeValue = 'Tiếp tục ';
    storyReplay.hidden = false;
  }
}

function showContext(healthy) {
  get('device-message').hidden = healthy;
  game.classList.toggle('unavailable', !healthy);
}

function setMode(next) {
  mode = next;
  game.dataset.mode = next;
  game.dataset.quest = quests[renderedIndex]?.id || '';
  guide.hidden = !['walk', 'walking'].includes(next);
}

function updateHud() {
  const current = Math.min(progress.next, quests.length - 1);
  const area = quests[current].area;
  get('place-name').textContent = renderedIndex === null
    ? (mode === 'ending' ? 'Hải Đăng' : quests[current].title)
    : quests[renderedIndex]?.title || quests[current].title;
  const meter = get('progress');
  meter.setAttribute('aria-label', progress.next + ' trên ' + quests.length + ' nhiệm vụ');
  const dots = areaNames.map((label, i) => {
    const dot = document.createElement('span');
    dot.title = label;
    if (i < area || progress.next === quests.length) dot.classList.add('filled');
    else if (i === area) dot.classList.add('current');
    return dot;
  });
  meter.replaceChildren(...dots);
}

function save() {
  try {
    storage.setItem(storageKey, JSON.stringify({ version: 1, ...progress }));
    afterSaveLabel = '';
  } catch {
    afterSaveLabel = 'Chưa lưu được';
  }
  world.updateProgress(progress.next, progress.gear, progress.bonus);
  updateHud();
}

function setCue(value = '') {
  cue.textContent = value || afterSaveLabel;
}

function say(id, remember = true) {
  if (remember) spoken = id;
  void audio.speak(id);
}

function displayResult(text = '') {
  result.hidden = !text;
  result.textContent = text;
}

function setTally(text = '') {
  tally.hidden = !text;
  tally.textContent = text;
}

function updateActions(actions) {
  const focusedId = document.activeElement?.dataset?.action;
  rack.replaceChildren(...actions.map(({ id, label, primary }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'action' + (primary ? ' primary' : '') + (id.startsWith('number-') ? ' number' : '');
    button.dataset.action = id;
    button.textContent = label;
    button.addEventListener('click', () => activate(id));
    return button;
  }));
  if (focusedId && rack.contains(document.activeElement) === false) {
    const replacement = Array.from(rack.children).find(button => button.dataset.action === focusedId);
    if (replacement && game.matches(':focus-within')) replacement.focus({ preventScroll: true });
  }
}

function setItems(items, enabled = true) {
  const focusedId = document.activeElement?.dataset?.piece;
  pieces.replaceChildren();
  worldButtons.clear();
  for (const item of items) {
    const canTouch = enabled && item.label;
    if (!canTouch && !item.badge) continue;
    const button = document.createElement(canTouch ? 'button' : 'div');
    button.className = 'world-piece';
    button.dataset.piece = item.id;
    if (item.group) button.dataset.group = item.group;
    button.style.visibility = 'hidden';
    if (canTouch) {
      button.type = 'button';
      button.setAttribute('aria-label', item.label);
      if (item.drag) button.dataset.drag = 'true';
      if (item.highlight) button.dataset.hint = 'true';
      if (armed === item.id) button.dataset.selected = 'true';
      button.addEventListener('click', () => {
        if (performance.now() < suppressClick) return;
        if (armed && armed !== item.id && !item.drag) activate(armed, item.id);
        else activate(item.id);
      });
      if (item.drag) button.addEventListener('pointerdown', event => grip(event, item));
    }
    if (item.badge) {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = item.badge;
      badge.setAttribute('aria-hidden', 'true');
      button.append(badge);
    }
    if (item.name) {
      const name = document.createElement('span');
      name.className = 'person-name';
      name.textContent = item.name;
      name.setAttribute('aria-hidden', 'true');
      button.append(name);
    }
    pieces.append(button);
    worldButtons.set(item.id, button);
    if (focusedId === item.id && canTouch) button.dataset.restoreFocus = 'true';
  }
}

function projectControls(frame) {
  lastFrame = frame;
  const place = (element, x, y, width, height) => {
    const px = Math.round(x);
    const py = Math.round(y);
    const current = projected.get(element);
    if (current?.x === px && current.y === py && current.width === width && current.height === height) return;
    if (!current || current.x !== px || current.y !== py) {
      const offset = element === guide ? '-50%, -61%' : '-50%, -50%';
      element.style.transform = 'translate3d(' + px + 'px, ' + py + 'px, 0) translate(' + offset + ')';
    }
    if (width !== undefined && current?.width !== width) element.style.width = width + 'px';
    if (height !== undefined && current?.height !== height) element.style.height = height + 'px';
    projected.set(element, { x: px, y: py, width, height });
  };
  if (!guide.hidden) {
    place(guide, ...frame.guide);
    const visibility = frame.motion ? 'hidden' : 'visible';
    if (guide.style.visibility !== visibility) guide.style.visibility = visibility;
  }
  // A moving camera can put the tap target on a different object before the release.
  if (!frame.boardReady) return;
  for (const [id, el] of worldButtons) {
    const point = frame.props.get(id);
    if (!point) continue;
    const isStick = /^digit-|^[hv][0-5]$/.test(id);
    place(el, ...frame.point(point.x, point.y, point.z),
      Math.max(isStick ? 19 : 37, Math.round(point.w * frame.unit)),
      Math.max(isStick ? 18 : 37, Math.round(point.h * frame.unit)));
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
  setTally(mode === 'solved' || mode === 'ending' ? '' : model.tally || model.note);
  if (mode === 'challenge') updateActions(model.controls || []);
}

function markerPosition() {
  if (progress.next === 1 && !progress.gear) return 8.65;
  return progress.next === 0 ? -3.22 : position(Math.min(progress.next, quests.length - 1));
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
  displayResult();
  setCue();
  updateActions([{ id: 'next', label: progress.next === 0 ? 'Theo Tí' : 'Đi tiếp', primary: true }]);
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
  quest = makeQuest(renderedQuest.id);
  armed = null;
  setMode('challenge');
  updateHud();
  setCue(shortCues[renderedQuest.id]);
  displayResult();
  drawQuest();
  say(renderedQuest.id);
  const id = renderedQuest.id;
  const warm = [quests[renderedIndex + 1]?.id, hints.has(id) ? id + '-hint' : null];
  if (clipPrompts.has(id)) warm.push(id === 'candles' ? 'candles-prompt-1' : id + '-prompt');
  if (id === 'supplies') warm.push('supplies-prompt-3', 'supplies-prompt-0');
  if (id === 'row') warm.push('row-boy', 'row-girl', 'row-viet');
  audio.warm(warm.filter(Boolean));
}

function openGear() {
  renderedIndex = 1;
  renderedQuest = null;
  setMode('gear');
  updateHud();
  get('place-name').textContent = 'Xưởng của Tí';
  setCue();
  drawQuest({
    origin: 8.65, focus: [8.65, 0.3, 0.4], gearView: true,
    items: [
      { id: 'lamp', kind: 'gear-lamp', x: -1.69, z: 0.25, label: 'Đèn Soi', highlight: true },
      { id: 'glove', kind: 'gear-glove', x: 1.69, z: 0.25, label: 'Găng Kéo', highlight: true },
    ],
  });
  updateActions([{ id: 'lamp', label: 'Đèn Soi' }, { id: 'glove', label: 'Găng Kéo' }]);
  say('gear');
}

function openBonus() {
  setMode('bonus');
  const lamp = progress.gear === 'lamp';
  const items = bonusStep === 0 ? [{
    id: 'use-gear', kind: lamp ? 'gear-lamp' : 'basket', x: lamp ? -1.86 : 2.2, z: 0.34,
    label: lamp ? 'Soi bụi' : 'Kéo giỏ', highlight: true, drag: !lamp,
  }] : [{ id: 'bonus-gem', kind: 'gem', x: lamp ? -0.98 : -0.84, z: 0.36, label: 'Nhặt viên màu', highlight: true }];
  drawQuest({ origin: 8.65, focus: [8.65, 0.3, 0.4], gearView: true, bonusPath: lamp ? 'lamp' : 'glove', items });
  updateActions([{ id: 'next', label: 'Đi tiếp', primary: true }]);
  if (bonusStep === 0) say(progress.gear);
}

function complete() {
  const id = renderedQuest.id;
  progress.next += 1;
  save();
  setMode('solved');
  drawQuest();
  displayResult(quest.result);
  setCue();
  audio.tone('complete');
  game.dataset.flash = 'true';
  window.setTimeout(() => delete game.dataset.flash, 650);
  if (id === 'beacon') {
    endAdventure(true);
    return;
  }
  say(['bridge', 'merge', 'row'].includes(id) ? id + '-done' : 'done');
  updateActions([{ id: 'next', label: 'Đi tiếp', primary: true }]);
}

function endAdventure(fresh) {
  renderedIndex = quests.length - 1;
  setMode('ending');
  world.focusMarker(renderedIndex, 'end');
  updateHud();
  if (!fresh) {
    world.resetHero(position(renderedIndex) - 2.5, 2.05);
    world.showBridge();
    setItems([]);
    setTally();
  }
  displayResult(fresh ? quest.result : '');
  setCue('Lễ hội bắt đầu!');
  say('end');
  updateActions([{ id: 'visit', label: 'Dạo đảo', primary: true }]);
}

function visit() {
  renderedIndex = null;
  quest = null;
  setMode('visit');
  world.paint(null, -1);
  world.showBridge();
  world.focusMarker(quests.length - 1, 'end');
  setTally();
  setItems([]);
  displayResult();
  setCue();
  updateActions([{ id: 'back-to-bridge', label: 'Về cây cầu' }]);
}

function next() {
  if (mode === 'solved' || mode === 'bonus') freeWalk();
  walkToQuest();
}

function activate(id, target = null) {
  audio.unlock();
  if (id === 'next') { next(); return; }
  if (id === 'visit' && mode === 'ending') { visit(); return; }
  if (id === 'back-to-bridge' && mode === 'visit') {
    world.resetHero(-4.1, 1.42);
    updateActions([{ id: 'back-to-beacon', label: 'Về hải đăng' }]);
    return;
  }
  if (id === 'back-to-beacon' && mode === 'visit') {
    world.resetHero(position(quests.length - 1) - 2.5, 2.05);
    updateActions([{ id: 'back-to-bridge', label: 'Về cây cầu' }]);
    return;
  }
  if (mode === 'gear' && (id === 'lamp' || id === 'glove')) {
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
    const previous = armed;
    armed = armed === id ? null : id;
    if (worldButtons.get(previous)) delete worldButtons.get(previous).dataset.selected;
    if (armed) worldButtons.get(armed).dataset.selected = 'true';
    audio.tone('step');
    return;
  }
  armed = null;
  if (feedback === 'complete') { complete(); return; }
  if (feedback.startsWith('voice-')) { say(feedback.slice(6), false); return; }
  drawQuest();
  if (feedback === 'prompt') {
    const lastPrompt = quest.view().controls?.length > 0;
    if (code === 'supplies') {
      setCue(lastPrompt ? 'Còn mấy?' : 'Gửi ba kiện');
      say(lastPrompt ? 'supplies-prompt-0' : 'supplies-prompt-3');
    } else {
      setCue(code === 'candles' && quest.phase === 1 ? 'Tắt hết' : promptCues[code]);
      say(code === 'candles' ? 'candles-prompt-' + quest.phase : code + '-prompt');
    }
  } else if (feedback === 'retry') {
    audio.tone('retry');
    if (performance.now() - lastRetry > 1600 || lastRetry === 0) {
      say(hints.has(code) ? code + '-hint' : 'retry', false);
      lastRetry = performance.now();
    }
  } else if (feedback.startsWith('count-')) {
    say(feedback, false);
  } else {
    audio.tone(target || code === 'bridge' ? 'place' : 'step');
  }
}

function grip(event, item) {
  if (!event.isPrimary || event.button !== 0) return;
  dragged = { id: event.pointerId, item, startX: event.clientX, startY: event.clientY, held: false };
}

function moveDrag(event) {
  if (event.pointerId !== dragged?.id) return;
  const distance = Math.hypot(event.clientX - dragged.startX, event.clientY - dragged.startY);
  if (!dragged.held && distance <= 10) return;
  dragged.held = true;
  dragCopy.hidden = false;
  dragCopy.dataset.kind = dragged.item.kind;
  dragCopy.style.left = event.clientX + 'px';
  dragCopy.style.top = event.clientY + 'px';
}

function endDrag(event, canceled = false) {
  if (event.pointerId !== dragged?.id) return;
  const { held, item } = dragged;
  dragged = null;
  dragCopy.hidden = true;
  if (!held) return;
  suppressClick = performance.now() + 400;
  if (canceled) return;
  let target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-piece]')?.dataset.piece;
  if (!target) {
    let nearby = 59;
    for (const [id, point] of lastFrame.props) {
      if (id === item.id) continue;
      const [x, y] = lastFrame.point(point.x, point.y, point.z);
      const distance = Math.hypot(x - event.clientX, y - event.clientY);
      const edge = Math.max(33, Math.min(55, point.w * lastFrame.unit * 0.46));
      if (distance < edge && distance < nearby) {
        target = id;
        nearby = distance;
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
  audio.warm(['retry', 'done', 'bridge-done', 'bridge']);
}

function enterAdventure() {
  dock.hidden = false;
  if (progress.next === quests.length) { endAdventure(false); return; }
  if (progress.next) world.resetHero(Math.max(7.15, markerPosition() - 6.5));
  freeWalk();
  if (progress.next) say('resume');
  else spoken = story[story.length - 1].clip;
}

function readStoryStep() {
  const current = storyStep;
  void audio.speak(story[current].clip, () => {
    if (mode === 'intro' && storyStep === current && current < story.length - 1) showStoryStep(current + 1);
  });
}

function showStoryStep(index) {
  storyStep = index;
  const { clip, title, caption } = story[index];
  const last = index === story.length - 1;
  storyView.dataset.clip = clip;
  get('story-title').textContent = title;
  get('story-caption').textContent = caption;
  storyNext.textContent = last ? (progress.next ? 'Tiếp tục' : 'Vào game') : 'Tiếp';
  storySkip.hidden = last;
  world.showStory(index);
  readStoryStep();
}

function openStory() {
  startSession();
  setMode('intro');
  storyView.hidden = false;
  audio.warm(story.map(step => step.clip));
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

canvas.addEventListener('pointerup', event => {
  if (!['walk', 'visit', 'solved'].includes(mode) || event.button !== 0 || !event.isPrimary || dragged) return;
  const point = world.worldPoint(event.clientX, event.clientY);
  if (!point) return;
  if (mode === 'walk' && point.x >= markerPosition() - 0.8 && Math.abs(point.z) < 3.5) {
    walkToQuest();
  } else {
    const limit = mode === 'visit' ? position(quests.length - 1) + 4.7 : markerPosition() - 0.65;
    const x = Math.min(limit, Math.max(-11.5, point.x));
    const z = x < 6.7 && x > -1.65 ? 0 : Math.max(-2.5, Math.min(3.4, point.z));
    if ((mode === 'solved' && progress.next === 1) || mode !== 'solved') world.travel(x, z);
  }
});
world && canvas.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('pointermove', moveDrag);
document.addEventListener('pointerup', event => endDrag(event));
document.addEventListener('pointercancel', event => endDrag(event, true));
guide.addEventListener('click', () => { audio.unlock(); walkToQuest(); });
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
