import { lines } from './narration.mjs';

const clipFor = id => id.startsWith('count-')
  ? new URL('../audio/num_' + id.slice(6) + '.wav', import.meta.url)
  : new URL('./audio/' + id + '.m4a', import.meta.url);

export function createAudio(onPlayback) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  let context;
  let current;
  let voice;
  let generation = 0;
  let muted = false;

  function unlock() {
    try {
      if (!context && AudioContext) context = new AudioContext();
      if (context?.state !== 'running') context?.resume().catch(() => {});
    } catch {
      context = null;
    }
  }

  function load(id) {
    if (!context) return Promise.resolve(null);
    if (!buffers.has(id)) {
      buffers.set(id, fetch(clipFor(id))
        .then(response => {
          if (!response.ok) throw new Error('Audio ' + response.status);
          return response.arrayBuffer();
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
      current.stop();
      current = null;
    }
    if (voice && window.speechSynthesis) {
      voice.onend = voice.onerror = null;
      window.speechSynthesis.cancel();
      voice = null;
    }
    onPlayback(false);
  }

  async function speak(id, onEnd) {
    stop();
    if (muted || (!lines[id] && !id.startsWith('count-'))) return;
    const playId = generation;
    const buffer = await load(id);
    if (generation !== playId || muted) return;
    const finished = () => {
      if (generation !== playId) return;
      onPlayback(false);
      onEnd?.();
    };
    if (buffer && context.state === 'running') {
      current = context.createBufferSource();
      current.buffer = buffer;
      current.connect(context.destination);
      current.onended = () => {
        current = null;
        finished();
      };
      current.start();
      onPlayback(true);
    } else if (window.speechSynthesis && lines[id]) {
      voice = new SpeechSynthesisUtterance(lines[id]);
      voice.lang = 'vi-VN';
      voice.rate = 0.88;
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

  function tone(event) {
    if (!context || context.state !== 'running' || muted) return;
    const notes = {
      step: [440], place: [390, 550], complete: [440, 550, 660, 880], retry: [278, 248],
    }[event];
    if (!notes) return;
    notes.forEach((frequency, i) => {
      const time = context.currentTime + i * 0.095;
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(frequency, time);
      envelope.gain.setValueAtTime(0.0001, time);
      envelope.gain.exponentialRampToValueAtTime(event === 'retry' ? 0.035 : 0.075, time + 0.018);
      envelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
      oscillator.connect(envelope);
      envelope.connect(context.destination);
      oscillator.start(time);
      oscillator.stop(time + 0.17);
    });
  }

  return {
    unlock, speak, tone, stop,
    warm(ids) { ids.forEach(id => { void load(id); }); },
    setMuted(value) { muted = value; if (muted) stop(); },
  };
}
