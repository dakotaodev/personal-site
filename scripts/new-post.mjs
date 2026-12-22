import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const title = process.argv.slice(2).join(' ').trim();

if (!title) {
  console.error('Usage: npm run new:post -- "Post title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-');

const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0'),
].join('-');
const directory = join(process.cwd(), 'src', 'content', 'writing');
const file = join(directory, `${today}-${slug}.md`);
const escapedTitle = title.replaceAll("'", "''");

const content = `---
title: '${escapedTitle}'
description: ''
excerpt: ''
pubDate: '${today}'
type: essay
lane: engineering
tags: []
draft: true
---

Question: What am I trying to understand?

Claim: What do I currently believe?

Evidence: What experience or observation supports it?

Change: What should the reader see differently afterward?
`;

await mkdir(directory, { recursive: true });
await writeFile(file, content, { encoding: 'utf8', flag: 'wx' });
console.log(`Created ${file}`);
