// Folds the built site into one file, preview.html, for sharing a private draft.
// Links between pages become #links. The real site is what's in dist/.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
const pages = [['home', 'dist/index.html'], ...readdirSync('dist', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`dist/${d.name}/index.html`)).map((d) => [d.name, `dist/${d.name}/index.html`])];
const link = (h) => h.replaceAll('href="https://storytimes.uk/"', 'href="#home"').replace(/(src|href)="(\/brand\/[^"]+\.(png|jpg|webp))"/g, (_, a, p, x) => `${a}="data:image/${x === 'jpg' ? 'jpeg' : x};base64,${readFileSync('dist' + p).toString('base64')}"`).replace(/href="\/([\w-]*)\/?"/g, (_, p) => `href="#${p || 'home'}"`);
const read = (f) => readFileSync(f, 'utf8');
const home = read('dist/index.html');
let css = [...home.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => read('dist' + m[1])).join('\n')
  + [...home.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
css = css.replace(/@font-face\s*{[^}]*}/g, (r) => (/U\+(0102|0370|0301|0460|1F00|0100)/i.test(r) ? '' : r))
  .replace(/url\((\/_astro\/[^)]+\.woff2)\)/g, (_, p) => `url(data:font/woff2;base64,${readFileSync('dist' + p).toString('base64')})`)
  .replace(/,\s*url\([^)]+\.woff\)\s*format\(["']?woff["']?\)/g, '');
const part = (h, re) => h.match(re)[0];
const script = [...home.matchAll(/<script type="module"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
const mains = pages.map(([id, f]) => { const h = read(f); return part(h, /<main>[\s\S]*<\/main>/).replace('<main>', `<main data-page="${id}" data-title="${part(h, /<title>[^<]*/).slice(7)}"${id === 'home' ? '' : ' hidden'}>`).replaceAll('id="dots"', `id="dots-${id}"`).replaceAll('url(#dots)', `url(#dots-${id})`); }).join('\n');
writeFileSync('preview.html', `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>StoryTimes website draft</title>
<meta name="claude:search" content="Private first draft of the StoryTimes website: home, format, playbook, live style guide, press, chapters and Leeds. Click through the pages like a normal site. Constructivist poster look in navy, orange and cream. Ochre labels mark what is still to settle.">
<style>${css}</style></head><body>
${link(part(home, /<header class="site">[\s\S]*?<\/header>/))}
${link(mains)}
${link(part(home, /<footer class="site">[\s\S]*?<\/footer>/))}
<script type="module">${script}</script>
<script>{
const show = () => {
  const spot = document.getElementById(location.hash.slice(1));
  if (spot && !spot.closest('main').hidden) return spot.scrollIntoView();
  const all = [...document.querySelectorAll('main')], id = location.hash.slice(1), to = all.find((m) => m.dataset.page === id) ?? all[0];
  all.forEach((m) => { m.hidden = m !== to; });
  document.querySelectorAll('nav a').forEach((a) => a.getAttribute('href') === '#' + to.dataset.page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
};
addEventListener('hashchange', show); show();
}</script></body></html>`);
console.log('preview.html written,', pages.length, 'pages');
