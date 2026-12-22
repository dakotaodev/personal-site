# Dakota Oberhauser — personal site

A simple, writing-first personal site built with Astro and deployed to GitHub Pages.

## Commands

```bash
npm install
npm run dev
npm run build
npm run check:links
npm run preview
npm run new:post -- "Post title"
```

## Structure

```text
src/
  components/       shared navigation and writing list
  content/writing/  Markdown and MDX posts
  layouts/          site and article layouts
  pages/            public routes
  styles/           global design system
scripts/
  new-post.mjs      draft generator
```

See [WRITING.md](./WRITING.md) for the editorial and publishing workflow.
