/**
 * Prepares every photo for NeocasterTV (run: node scripts/prepare-images.mjs).
 * Player captures (D:/iptv img/tv): top 58px (app title bar) cropped, upscaled to 1920px wide (lanczos3 + light sharpen), WebP q92.
 * Pixel sizes of the player images go to src/data/screen-sizes.json for next/image.
 * Hero = public/images/sections/nc-hero-family.webp: Pexels photo 7477710 (free licence),
 * https://www.pexels.com/photo/an-eldery-couple-watching-television-together-7477710/ ; resize 2560 wide, lanczos3, sharpen 0.6, WebP q90.
 * Posters = small thumbnails for the on-demand strip (D:/iptv img/movie + D:/iptv img/filem), 2x display size.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const DIR = 'D:/iptv img/tv';
const list = fs.readdirSync(DIR);
for (const d of ['player', 'sections', 'blog', 'posters']) await mkdir(out(d), { recursive: true });

const screens = {
  'nc-series-wall': 0, 'nc-uk-general': 6, 'nc-nba-package': 4, 'nc-college-football': 3, 'nc-abc-network': 13,
  'nc-cbs-network': 14, 'nc-news-aerial': 7, 'nc-sports-vip': 8, 'nc-f1-interview': 9, 'nc-uefa-replay': 10,
  'nc-champions-replay': 11, 'nc-hbo-originals': 12, 'nc-us-news': 16,
};
const sizes = {};
for (const [name, idx] of Object.entries(screens)) {
  const src = `${DIR}/${list[idx]}`;
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

await sharp(process.env.HERO_SRC || 'D:/IPTV branded/aagent atoumiotn/site-brands/neocastertv-site/scripts/hero-source.jpg')
  .resize({ width: 2560, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 90 }).toFile(out('sections', 'nc-hero-family.webp'));

const pool = [
  ...fs.readdirSync('D:/iptv img/movie').map((f) => `D:/iptv img/movie/${f}`),
  ...fs.readdirSync('D:/iptv img/filem').filter((f) => f.startsWith('new-movie')).slice(0, 10).map((f) => `D:/iptv img/filem/${f}`),
];
let n = 0;
for (const f of pool) {
  try {
    n += 1;
    await sharp(f).resize(260, 390, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.4 }).webp({ quality: 88 }).toFile(out('posters', `nc-poster-${String(n).padStart(2, '0')}.webp`));
  } catch { n -= 1; }
}
console.log('done', n, 'posters');
