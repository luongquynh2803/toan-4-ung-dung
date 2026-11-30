import { lines } from './narration.mjs';

const clipFor = id => (id.startsWith('count-')
  ? new URL('../audio/num_' + id.slice(6) + '.wav', import.meta.url)
  : new URL('./audio/' + id + '.m4a', import.meta.url));

export function createAudio(onPlayback) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  let context = null;
  let current = null;
  let voice = null;
  let generation = 0;
  let muted = false;

  function unlock() {
    try {
      if (!context && AudioContext) context = new AudioContext();
      if (context && context.state !== 'running') context.resume().catch(() => {});
    } catch {
      context = null;
    }
  }

  function load(id) {
    if (!context) return Promise.resolve(null);
    if (!buffers.has(id)) {
      buffers.set(id, fetch(clipFor(id))
        .then(res => {
          if (!res.ok) throw new Error('Audio ' + res.status);
          return res.arrayBuffer();
        })
        .then(bytes => context.decodeAudioData(bytes))
        .catch(() => {
          buffers.delete(id);
          return null;
        }));
    }
    return buffers.get(id);
  }

  function stop() {
    generation += 1;
    if (current) {
      current.onended = null;
      try { current.stop(); } catch {}
      current = null;
    }
    if (voice && window.speechSynthesis) {
      voice.onend = voice.onerror = null;
      window.speechSynthesis.cancel();
      voice = null;
    }
    onPlayback(false);
  }

  async function speak(id, onEnd, textOverride = null) {
    stop();
    const fallbackText = textOverride || lines[id];
    if (muted || (!fallbackText && !id.startsWith('count-'))) return;
    const playId = generation;
    const buffer = textOverride ? null : await load(id);
    if (generation !== playId || muted) return;
    const finished = () => {
      if (generation !== playId) return;
      onPlayback(false);
      onEnd?.();
    };
    if (buffer && context && context.state === 'running') {
      current = context.createBufferSource();
      current.buffer = buffer;
      current.connect(context.destination);
      current.onended = () => {
        current = null;
        finished();
      };
      current.start();
      onPlayback(true);
    } else if (window.speechSynthesis && fallbackText) {
      voice = new SpeechSynthesisUtterance(fallbackText);
      voice.lang = 'vi-VN';
      voice.rate = 0.92;
      voice.onstart = () => onPlayback(true);
      voice.onend = () => {
        voice = null;
        finished();
      };
      voice.onerror = () => {
        voice = null;
        onPlayback(false);
      };
      window.speechSynthesis.speak(voice);
    }
  }

  function note(freq, offset, dur, type = 'triangle', gain = 0.085) {
    if (!context || context.state !== 'running' || muted) return;
    const t = context.currentTime + offset;
    const osc = context.createOscillator();
    const env = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(env);
    env.connect(context.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function tone(event) {
    if (!context || context.state !== 'running' || muted) return;
    if (event === 'step') {
      note(480, 0, 0.11, 'triangle', 0.075);
    } else if (event === 'place') {
      note(420, 0, 0.1, 'triangle', 0.08);
      note(630, 0.08, 0.14, 'triangle', 0.085);
    } else if (event === 'complete') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * 0.085, 0.22, 'triangle', 0.095));
    } else if (event === 'boss-hit') {
      note(140, 0, 0.22, 'sawtooth', 0.11);
      note(520, 0.09, 0.15, 'square', 0.07);
      note(784, 0.2, 0.22, 'triangle', 0.09);
    } else if (event === 'break') {
      [310, 220, 290, 190].forEach((f, i) => note(f, i * 0.09, 0.14, 'sawtooth', 0.07));
    } else if (event === 'retry') {
      note(280, 0, 0.12, 'triangle', 0.05);
      note(240, 0.1, 0.14, 'triangle', 0.05);
    }
  }

  function heroSfx(heroId) {
    if (!context || context.state !== 'running' || muted) return;
    if (heroId === 'mario') {
      [260, 390, 520].forEach((f, i) => note(f, i * 0.04, 0.08, 'square', 0.065));
      note(987.77, 0.18, 0.09, 'square', 0.085);
      note(1318.51, 0.27, 0.28, 'square', 0.085);
    } else if (heroId === 'sanji') {
      [240, 360, 520, 740].forEach((f, i) => note(f, i * 0.06, 0.13, 'sawtooth', 0.07));
      note(880, 0.28, 0.24, 'triangle', 0.09);
    } else if (heroId === 'zoro') {
      note(1480, 0, 0.08, 'triangle', 0.08);
      [0.09, 0.21, 0.33].forEach((d, i) => {
        note(960 + i * 180, d, 0.08, 'sawtooth', 0.08);
        note(280, d + 0.04, 0.12, 'sawtooth', 0.085);
      });
    } else if (heroId === 'pikachu') {
      [1320, 1760, 1480, 2093, 1567, 2349].forEach((f, i) => note(f, i * 0.055, 0.09, 'square', 0.065));
    } else if (heroId === 'franky') {
      note(440, 0, 0.12, 'square', 0.08);
      note(880, 0.12, 0.14, 'square', 0.08);
      note(1520, 0.28, 0.3, 'sawtooth', 0.08);
      note(190, 0.28, 0.32, 'square', 0.075);
    } else if (heroId === 'nika' || heroId === 'luffy') {
      [110, 110, 180, 240, 523, 659, 784, 1046].forEach((f, i) => note(f, i * 0.08, 0.18, f > 300 ? 'triangle' : 'sine', 0.1));
    } else {
      tone('complete');
    }
  }

  return {
    unlock,
    speak,
    tone,
    heroSfx,
    stop,
    warm(ids) { ids.forEach(id => { void load(id); }); },
    setMuted(value) { muted = value; if (muted) stop(); },
  };
}
