# Writing workflow

The site uses Astro content collections and plain Markdown or MDX. There is no CMS or database.

## Create a draft

```bash
npm run new:post -- "Post title"
```

This creates a dated Markdown file in `src/content/writing/` with `draft: true`.

## Frontmatter

- `title`: page and feed title
- `description`: search and social description
- `excerpt`: optional homepage excerpt; body text is used when omitted
- `pubDate`: publication date
- `updatedDate`: optional revision date
- `type`: `note`, `field-note`, or `essay`
- `lane`: `engineering`, `building`, or `life`
- `tags`: optional free-form tags
- `draft`: drafts are excluded from the production homepage, routes, archive, and RSS

## Preview and publish

```bash
npm run dev
npm run build
```

When the draft is ready, set `draft: false`, commit it, and merge to `main`. GitHub Pages deploys automatically. The homepage, Writing archive, Notes page, RSS feed, sitemap, and reading routes update from the content collection.

## Editorial rhythm

- Capture ideas in a single Obsidian `Writing Inbox` note.
- Review the inbox for 20 minutes each Sunday.
- Aim for one considered essay every two weeks.
- Publish short notes when an idea is useful but does not need a full essay.
- Revisit the cadence monthly; writing should support life rather than compete with it.
