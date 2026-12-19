import { narrationAudio } from './data/audioManifest.js';

let muted = false;
let currentAudio = null;
let generation = 0;

export function say(text, style = 'normal', id = null) { return { text, style, id }; }
export function ask(text, id = null) { return { text, style: 'question', id }; }
export function cheer(text, id = null) { return { text, style: 'encouragement', id }; }
export function think(text, id = null) { return { text, style: 'thinking', id }; }
export function emphasize(text, id = null) { return { text, style: 'emphasis', id }; }

export function setMuted(value) {
  muted = Boolean(value);
  if (muted) stopNarration();
}
export function isMuted() { return muted; }

export function stopNarration() {
  generation += 1;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

async function playMp3(url) {
  return new Promise(resolve => {
    const audio = new Audio(url);
    currentAudio = audio;
    const finish = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', () => {
      console.warn(`[audio] Failed to load or play: ${url}`);
      finish();
    }, { once: true });
    audio.play().catch(() => {
      console.warn(`[audio] Playback blocked or failed: ${url}`);
      finish();
    });
  });
}

export async function narrate(segments, enabled = true) {
  if (!enabled || muted || typeof window === 'undefined') return;
  stopNarration();
  const run = generation;
  const list = Array.isArray(segments) ? segments : [segments];
  for (const segment of list) {
    if (muted || run !== generation) break;
    if (!segment?.id) {
      if (segment?.text) console.warn('[audio] Narration segment missing audio id:', segment.text);
      continue;
    }
    const entry = narrationAudio[segment.id];
    if (!entry?.file) {
      console.warn(`[audio] Audio id "${segment.id}" not found in audioManifest.`);
      continue;
    }
    const url = `/assets/audio/${entry.file}?v=2`;
    const response = await fetch(url, { method: 'HEAD' }).catch(() => null);
    if (muted || run !== generation) break;
    if (response?.ok) {
      await playMp3(url);
    } else {
      console.warn(`[audio] Missing MP3 file for id "${segment.id}": ${url}`);
    }
  }
}

export function preloadNarration() {}
