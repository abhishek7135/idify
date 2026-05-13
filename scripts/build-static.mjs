import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');

const entries = [
  '.nojekyll',
  'index.html',
  'about.html',
  'favicon.svg',
  'og.png',
  'sitemap-index.xml',
  'real.mp4',
  'mob-real.mp4',
  'idify-home-patch.js',
  'idify-about-patch.js',
  '_astro',
  '_vercel',
];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const entry of entries) {
  await cp(join(root, entry), join(dist, entry), { recursive: true });
}

await mkdir(join(dist, 'about'), { recursive: true });
const aboutHtml = await readFile(join(root, 'about.html'), 'utf8');
const prettyAboutHtml = aboutHtml
  .replaceAll('./_astro/', '../_astro/')
  .replaceAll('./_vercel/', '../_vercel/')
  .replaceAll('./favicon.svg', '../favicon.svg')
  .replaceAll('./sitemap-index.xml', '../sitemap-index.xml')
  .replaceAll('./idify-about-patch.js', '../idify-about-patch.js')
  .replaceAll('href="./"', 'href="../"')
  .replaceAll('href="./about.html"', 'href="./"');
await writeFile(join(dist, 'about', 'index.html'), prettyAboutHtml);

console.log('Static site copied to dist/.');
