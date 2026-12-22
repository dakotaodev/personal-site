import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const base = '/personal-site';
const htmlFiles = [];

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (entry.name.endsWith('.html')) htmlFiles.push(path);
  }
}

function outputPath(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith(base)) return null;

  const relative = clean.slice(base.length).replace(/^\//, '');
  if (!relative) return join(dist, 'index.html');
  if (/\.[a-z0-9]+$/i.test(relative)) return join(dist, relative);
  return join(dist, relative, 'index.html');
}

await collect(dist);
const failures = [];
const requiredPaths = [
  'index.html',
  'start-here/index.html',
  'writing/index.html',
  'notes/index.html',
  'work/index.html',
  'now/index.html',
  'about/index.html',
  'resume/index.html',
  'blog/index.html',
  'rss.xml',
  'sitemap-index.xml',
  'Dakota_Oberhauser_Resume.pdf',
];

for (const path of requiredPaths) {
  try {
    await access(join(dist, path));
  } catch {
    failures.push(`Missing deployed path: /${path}`);
  }
}

for (const entry of await readdir(join(dist, 'writing'), { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  try {
    await access(join(dist, 'blog', entry.name, 'index.html'));
  } catch {
    failures.push(`Missing legacy route for /writing/${entry.name}/`);
  }
}

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/href=["']([^"']+)["']/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
    const target = outputPath(href);
    if (!target) continue;
    try {
      await access(target);
    } catch {
      failures.push(`${file.replace(`${dist}/`, '')}: ${href}`);
    }
  }
}

if (failures.length) {
  console.error(`Broken internal links:\n${failures.join('\n')}`);
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files; all internal links resolve.`);
