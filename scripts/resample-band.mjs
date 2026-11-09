/* Regenerates the AVIF and WebP candidates beside the JPEGs they come from.
   Run it after adding or replacing a photo in public/band: the browser picks
   one resource per format, so the extra files cost repository size and save
   bandwidth. The JPEG stays as the fallback, and every output keeps its
   source's pixel box — nothing here resamples, only re-encodes. */
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('public/band');

/* 50 and 75 are where a re-encode of an already-lossy JPEG stops adding its own
   artifacts and starts revealing the source's instead. Raise neither without
   looking at the largest thumb at full size. */
const FORMATS = [
  { ext: 'avif', options: { quality: 50, effort: 6 } },
  { ext: 'webp', options: { quality: 75, effort: 6 } },
];

const kb = (bytes) => (bytes / 1024).toFixed(0).padStart(4);

const files = (await readdir(SRC_DIR)).filter((name) => name.endsWith('.jpg')).sort();

for (const name of files) {
  const base = path.join(SRC_DIR, name);
  const source = sharp(base).rotate();
  const before = (await stat(base)).size;
  const widths = [];

  for (const { ext, options } of FORMATS) {
    const target = path.join(SRC_DIR, name.replace(/\.jpg$/, `.${ext}`));
    const info = await source.clone().toFile(target, options);
    widths.push(`${ext} ${kb(info.size)}kB (${((info.size / before) * 100).toFixed(0)}%)`);
  }

  console.log(`${name.padEnd(14)} jpeg ${kb(before)}kB  ${widths.join('  ')}`);
}
