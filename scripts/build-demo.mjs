// Builds demo/index.html: a static preview of the theme for people without a HubSpot portal.
// It inlines the theme's real CSS and module JS into demo/template.html so the preview stays in sync.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const modules = readdirSync(join(src, 'modules')).filter((d) => d.endsWith('.module')).sort();

const read = (p) => readFileSync(p, 'utf8');
const css = [read(join(src, 'css/main.css'))];
const js = [read(join(src, 'js/main.js'))];
for (const m of modules) {
  const dir = join(src, 'modules', m);
  if (existsSync(join(dir, 'module.css'))) css.push(`/* ${m} */\n` + read(join(dir, 'module.css')));
  if (existsSync(join(dir, 'module.js'))) js.push(`/* ${m} */\n` + read(join(dir, 'module.js')));
}

const out = read(join(root, 'demo/template.html'))
  .replace('/*__THEME_CSS__*/', () => css.join('\n'))
  .replace('/*__THEME_JS__*/', () => js.join('\n'));
writeFileSync(join(root, 'demo/index.html'), out);
console.log(`demo/index.html built from ${modules.length} modules`);
