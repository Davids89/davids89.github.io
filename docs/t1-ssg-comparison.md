# T1. Static site generator: Eleventy vs Astro

Checked 2026-12-13 against Eleventy 3.1.8 and Astro 7.5.1. I ran a small throwaway spike in a scratch directory, outside the repo. Statements marked "(spike)" were checked by running that spike.

| Criterion | Eleventy 3.1 | Astro 7.5 |
|---|---|---|
| Client JS by default | None. Eleventy doesn't inject client JS ([glossary](https://www.11ty.dev/docs/glossary/)). The spike output had 0 `<script>`. | None. Components render to HTML+CSS and client JS is stripped ([islands](https://docs.astro.build/en/concepts/islands/)). The spike output had 0 `<script>`. |
| Markdown + frontmatter | Built in ([markdown](https://www.11ty.dev/docs/languages/markdown/)). | Built in, using content collections ([docs](https://docs.astro.build/en/guides/content-collections/)). |
| Missing title/date fails the build | No schema. A 4-line `addPreprocessor` that throws does it ([preprocessors](https://www.11ty.dev/docs/config-preprocessors/)). Spike: exit 1, `./posts/bad.md: missing date`. This check is required: without it, a missing date silently becomes the file's creation date ([dates](https://www.11ty.dev/docs/dates/)). | Built in: a Zod schema on the collection ([docs](https://docs.astro.build/en/guides/content-collections/)). Spike: exit 1, and the error names `bad.md`. |
| Drafts | The same preprocessor returns `false` for `draft: true`. That is the official recipe ([preprocessors](https://www.11ty.dev/docs/config-preprocessors/)). Spike: the draft post was not built. | Filter in `getCollection(c, p => !p.data.draft)` ([docs](https://docs.astro.build/en/guides/content-collections/)). The filter must be repeated in the page list, prev/next and RSS. |
| Build-time highlighting | `@11ty/eleventy-plugin-syntaxhighlight` (Prism) runs at build time with no client JS. `preAttributes: {tabindex: 0}` adds the focus stop ([docs](https://www.11ty.dev/docs/plugins/syntaxhighlight/)). It emits class-based `<span class="token keyword">` and you supply the CSS. | Shiki is the default. It emits inline `style` colours per token from a fixed theme, plus `tabindex="0"` ([docs](https://docs.astro.build/en/guides/syntax-highlighting/)). Prism (classes) or the Shiki `css-variables` theme are needed to use our own tokens. |
| Heading ids, `#` anchors, TOC | `markdown-it-anchor` via `amendLibrary` ([markdown](https://www.11ty.dev/docs/languages/markdown/)). Spike output matches the mockup exactly: `<h2 id="why">Why <a class="anchor" href="#why" aria-label="Link to this section">#</a></h2>`. The TOC needs a ~10-line filter that lists the `h2` ids from the rendered post. | Ids are automatic, and `render()` returns a `headings` array for the TOC ([docs](https://docs.astro.build/en/guides/markdown-content/#heading-ids)). The `#` anchor needs `rehype-autolink-headings` (same page). |
| Reading time | No built-in. A one-line filter: words / 230. | The recipe adds 2-3 packages ([recipe](https://docs.astro.build/en/recipes/reading-time/)). The same one-line calculation on `entry.body` avoids them. |
| RSS with full HTML | The official `@11ty/eleventy-plugin-rss` renders `post.content` and makes URLs absolute with `renderTransforms`/`htmlBaseUrl`. It supports Atom or RSS ([docs](https://www.11ty.dev/docs/plugins/rss/)). | `@astrojs/rss`. For full content the recipe re-renders `body` with `markdown-it` + `sanitize-html` (2 more packages). Relative links are not made absolute, so that has to be hand-written ([recipe](https://docs.astro.build/en/recipes/rss/#including-full-post-content)). |
| Deploy to Pages | GitHub's own `upload-pages-artifact` / `deploy-pages` actions, using the official sample workflow. A user site needs no path prefix ([deployment](https://www.11ty.dev/docs/deployment/)). | The official `withastro/action@v6`. A user site needs no `base` ([docs](https://docs.astro.build/en/guides/deploy/github/)). |
| Dependencies (spike, `npm i`) | 4 direct packages, 137 installed, 29 MB. | 3 direct packages, 197 installed, 149 MB, before the 2 RSS packages. |
| Upgrade burden | Majors: 2.0 (Feb 2023), 3.0 (Oct 2024). v4 is in alpha and is being renamed "Build Awesome". The maintainers say plugins and commands stay compatible ([announcement](https://www.11ty.dev/blog/build-awesome/)). | Majors: 4.0 (Dec 2023), 5.0 (Dec 2024), 6.0 (Mar 2026), 7.0 (Jun 2026). That is two breaking upgrades in 2026 ([upgrade guides](https://docs.astro.build/en/upgrade-astro/)). |

## Highlighter and its CSS (B1, B3, both themes)

Prism, through the official Eleventy plugin. It produces classes, not inline colours, so the theme is about 8 rules (about 0.4 KB) that only use existing tokens: keywords `var(--acc)`, comments/punctuation `var(--mut)`, everything else `var(--fg)`. No new tokens are needed. Because the variables already switch under `prefers-color-scheme` and `data-theme`, dark mode needs no extra CSS. Contrast on `--code` (computed): light 14.4 / 5.9 / 5.8, dark 13.0 / 6.6 / 8.2. All are at or above 4.5:1.

B1 estimate for the T5 test post (1500 words + 3 code blocks):
- body: about 10 KB
- CSS: about 6.7 KB
- shell: about 3 KB
- Prism spans: about 16 KB at roughly 35 B per token

That is about 36 KB, under 50 KB.

## Recommendation: Eleventy 3.x

It meets every criterion with fewer moving parts:
- It installs about a third fewer packages and is about 5x smaller.
- It has had one major version every ~18 months, against Astro's two in 2026.
- Its official RSS plugin covers T7 completely (full HTML and absolute URLs). On Astro, T7 needs extra packages and custom code.
- Prism classes map directly onto our existing tokens.

Astro's real advantages are the built-in frontmatter schema and the `headings` array. On Eleventy, both cost under 15 lines (checked in the spike). Pin `@11ty/eleventy@^3` and treat the v4 "Build Awesome" rename as a later, optional upgrade.

**Decision:** approved by user: Eleventy 3.x.

## Questions for the user

1. Do you approve **Eleventy 3.x** (recommended) or **Astro 7.x** as the generator? Your answer will be recorded in the Decision line above.
