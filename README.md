# davids89.github.io

Personal site and blog, built with [Eleventy](https://www.11ty.dev/) 3.x and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev     # http://localhost:8080, rebuilds on save
```

`npm run build` writes the site to `_site/`.

## Add a post

1. `npm run new-post "Post title"` creates `src/posts/<slug>.md` with frontmatter (`title`, today's `date`, `tags`, `description`) and `draft: true`. It refuses to overwrite an existing file.
2. Write the body in Markdown. Use `##` headings (a table of contents appears with 2 or more) and fenced code blocks with a language (` ```js `), which are highlighted at build time.
3. Fill in `tags` and `description`, then delete the `draft: true` line to publish. `title` and `date` are required: the build fails naming the file if either is missing.
4. Push to `main`.

Drafts show up in `npm run dev` but are never built by `npm run build`, so they never ship.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`. If the build fails, nothing is deployed.
