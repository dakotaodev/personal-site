import type { CollectionEntry } from 'astro:content';

export type WritingEntry = CollectionEntry<'writing'>;

export function published(entries: WritingEntry[]) {
  return entries
    .filter((entry) => !entry.data.draft || !import.meta.env.PROD)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function entryExcerpt(entry: WritingEntry, maxLength = 520) {
  if (entry.data.excerpt) return entry.data.excerpt;

  const body = entry.body ?? '';
  const plain = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^import .*$/gm, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[>*_`~-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plain) return entry.data.description;
  if (plain.length <= maxLength) return plain;

  const clipped = plain.slice(0, maxLength);
  const lastSpace = clipped.lastIndexOf(' ');
  return `${clipped.slice(0, lastSpace)}…`;
}

export function formattedDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
