# davids89.github.io

Personal site and blog, built with [Eleventy](https://www.11ty.dev/) 3.x and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev     # http://localhost:8080, rebuilds on save
```

`npm run build` writes the site to `_site/`.

## Add a post

Posts arrive with T5. The plan: add `src/posts/<slug>.md` with frontmatter `title`, `date`, `tags`, `description` (and `draft: true` to hide it), then push to `main`.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`. If the build fails, nothing is deployed.
