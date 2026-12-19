import fs from 'node:fs';
import path from 'node:path';
import { narrationAudio } from '../src/data/audioManifest.js';
import {
  introNarration,
  wonderNarration,
  storySlides,
  storySlideNarration,
  simulationGuidance,
  reflectNarration,
  encouragementNarration
} from '../src/data/narration.js';

const root = process.cwd();
const manifestPath = path.join(root, 'scripts', 'elevenlabs_manifest.json');
const audioDir = path.join(root, 'public', 'assets', 'audio');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// 1. Validate elevenlabs_manifest.json for duplicate/invalid IDs
const ids = new Set();
for (const item of manifest) {
  if (!item.id || !/^[a-z0-9-]+$/.test(item.id)) throw new Error(`Invalid audio id: ${item.id}`);
  if (ids.has(item.id)) throw new Error(`Duplicate audio id: ${item.id}`);
  if (!item.text?.trim()) throw new Error(`Empty narration text: ${item.id}`);
  ids.add(item.id);
}

// 2. Validate every narration segment in narration.js has a valid id in narrationAudio
const allSegments = [
  ...introNarration(),
  ...wonderNarration(),
  ...storySlides.flatMap((_, i) => storySlideNarration(i)),
  ...simulationGuidance.flat(),
  ...reflectNarration(),
  ...encouragementNarration()
];

for (const seg of allSegments) {
  if (!seg?.id) throw new Error(`Narration segment missing audio id: "${seg?.text}"`);
  if (!narrationAudio[seg.id]) throw new Error(`Audio id "${seg.id}" missing from src/data/audioManifest.js`);
}

// 3. Validate every entry in narrationAudio has a valid filename and check MP3 existence
const missingFiles = [];
for (const [id, entry] of Object.entries(narrationAudio)) {
  if (!entry.file || !entry.file.endsWith('.mp3')) {
    throw new Error(`Invalid filename for "${id}": ${entry.file}`);
  }
  const filePath = path.join(audioDir, entry.file);
  if (!fs.existsSync(filePath)) {
    missingFiles.push({ id, file: entry.file });
  }
}

console.log(`PASS: ${allSegments.length} narration segments mapped; ${Object.keys(narrationAudio).length} manifest entries.`);
if (missingFiles.length) {
  console.warn(`WARN: ${missingFiles.length} MP3 file(s) not yet generated in public/assets/audio/:`);
  for (const m of missingFiles) console.warn(`  - ${m.id} -> ${m.file}`);
} else {
  console.log('PASS: All referenced MP3 files exist in public/assets/audio/.');
}
