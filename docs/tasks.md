# Backlog: davids89.github.io (portfolio + blog), v1

Design spec: `mockups/index.html`, `mockups/post.html`, `mockups/style.css`, `mockups/design-notes.md`.
"Matches the mockup" below means: same structure, same text (unless a task says otherwise), same CSS tokens,
checked side by side at 375 px and 1280 px wide, in light and dark.

## Global budgets (every page, every task that ships HTML)

- B1. HTML + CSS of any page < 50 KB uncompressed. No external fonts, no CDN, no client framework.
- B2. Total JS per page < 2 KB, and only the theme toggle (inline pre-paint script + click handler).
- B3. Text contrast >= WCAG AA (4.5:1 normal text) in light and dark. Tokens in `style.css` already pass; don't change them.
- B4. `<html lang="en">`, one `<h1>` per page, landmarks (`header`, `nav`, `main`, `footer`), skip link as first focusable element, visible `:focus-visible` on every link/button.
- B5. Animation (cursor blink, smooth scroll) only under `prefers-reduced-motion: no-preference`.
- B6. Usable without JS: everything readable and navigable; only the manual theme toggle is lost (system theme still applies).
- B7. No horizontal page scroll at 320 px (the posts table and code blocks may scroll inside their own box, keyboard-focusable).

## Ordered backlog

| id | title | priority | needs analyst | depends on |
|----|-------|----------|---------------|------------|
| T1 | Choose the static site generator | P0 | **yes (this is the analyst task)** | - |
| T2 | Create the repo and deploy a placeholder page to GitHub Pages | P0 | no (uses T1 result) | T1 |
| T3 | Base layout, styles and theme toggle | P0 | no | T2 |
| T4 | Home page: whoami, career, projects | P0 | no | T3 |
| T5 | Markdown posts and the post page | P0 | partly (highlighter/TOC plugin come from T1) | T3 |
| T6 | Posts table on the home page, with empty state | P0 | no | T4, T5 |
| T7 | RSS feed with full content | P1 | no | T5 |
| T8 | Meta tags, favicon and 404 page | P1 | no | T3 |
| T9 | CI quality gate: size budget and broken links | P1 | no | T2 (best after T6) |
| T10 | First real post (content, owner: David) | P1 | no | T5 |
| T11 | Custom domain (optional, undecided) | P2 | no | T2 |

MVP = T1-T6 (site live with real home content). T7-T10 complete v1. T11 only if the user decides on a domain.

---

### T1. Choose the static site generator (analyst)

**Why:** every build task depends on it; picking wrong means redoing layouts.
**Scope:** short comparison of Eleventy vs Astro (max 1 page), recommendation, user approves. No code beyond a throwaway spike if needed.
**Acceptance criteria:**
- [ ] Given the comparison, when the user reads it, then it answers for each option: client JS shipped by default (must be zero), Markdown + frontmatter posts, build-time syntax highlighting (no client JS), heading ids for TOC/anchors, reading time, RSS with full post HTML, official/simple GitHub Actions deploy to Pages, number of dependencies, upgrade/maintenance burden.
- [ ] Each claim links its source (official docs).
- [ ] It names the highlighter and how its CSS fits the B1 budget and both themes.
- [ ] The user has approved one option (recorded in the comparison).
**Dependencies:** none. **Analyst:** yes.

### T2. Create the repo and deploy a placeholder page to GitHub Pages

**Why:** proves the pipeline end to end before any design work; nothing else is visible without it.
**Scope:** repo `Davids89.github.io` (name to be confirmed by user), SSG skeleton from T1, GitHub Actions workflow that builds and deploys on push to `main`, a one-line placeholder home page, short README (how to run locally, how to add a post). Not in scope: styling, content.
**Acceptance criteria:**
- [ ] Given a push to `main`, when the workflow runs, then it builds and deploys, and https://davids89.github.io/ shows the placeholder.
- [ ] Given the deploy, when visiting https://davids89.github.io/solo_hevy/ and https://davids89.github.io/mysubs/, then both still load as before (check before and after).
- [ ] The site output contains no `solo_hevy/` or `mysubs/` paths.
- [ ] Given a fresh clone, when following the README, then the site runs locally with one install and one dev command.
- [ ] A failing build does not deploy (the previous version stays live).
**Dependencies:** T1. **Analyst:** no.

### T3. Base layout, styles and theme toggle

**Why:** shared shell for every page; the theme toggle and accessibility basics live here once.
**Scope:** port `mockups/style.css` as the single stylesheet; one base layout with skip link, header/nav, theme button, footer; inline theme scripts exactly as in the mockup. Nav and footer links that point to v1-out-of-scope pages (/now, /uses, CV.pdf) are **removed**, not left as `#`. GitHub footer link points to https://github.com/Davids89. RSS link added in T7.
**Acceptance criteria:**
- [ ] Header, nav and footer match the mockup, minus /now, /uses, CV.pdf; no link anywhere has `href="#"`.
- [ ] Given no saved choice, when the OS is dark/light, then the site follows it (`prefers-color-scheme`).
- [ ] Given I click the theme button, then the theme flips, and on reload / other pages it persists (localStorage `t`), with no flash of the wrong theme on load.
- [ ] Given localStorage is blocked, then the toggle still works for the current page and nothing throws.
- [ ] Keyboard only: Tab from page load reaches "Skip to content" first; Enter moves focus to `main`; focus ring visible on every interactive element.
- [ ] B1-B7 pass; the footer license joke text is kept or edited by the user (not removed by the developer).
**Dependencies:** T2. **Analyst:** no.

### T4. Home page: whoami, career, projects

**Why:** the career half of the product; useful to recruiters even with zero posts.
**Scope:** `$ whoami` block, lead, intro paragraph, badges, CHANGELOG (5 entries + education/certs line), 3 featured projects, using the text from `mockups/index.html`. Career and projects kept in one data or Markdown file each so David edits text without touching templates. The tagline and the optional "open to..." line stay as in the mockup until the user decides (see Open decisions). Move the inline `style` on the edu line into the stylesheet.
**Acceptance criteria:**
- [ ] Visually and textually matches `mockups/index.html` (except removed links from T3 and the posts section, done in T6).
- [ ] Career is an `<ol>`, newest first, each date in `<time datetime>`; projects use `<dl>` for Problem / My part / State.
- [ ] Given I change one job's text in the data file and rebuild, then the home page shows it with no template change.
- [ ] Project external links (Source, Live, Storybook, Live site) open the right URLs (all 200).
- [ ] Projects grid: 1 column under 40rem, 2 columns from 40rem.
- [ ] Cursor blink stops with reduced motion. B1-B7 pass.
**Dependencies:** T3. **Analyst:** no.

### T5. Markdown posts and the post page

**Why:** the blog half; makes writing a post = adding one Markdown file.
**Scope:** posts as Markdown files with frontmatter `title`, `date`, `tags`, `description`, optional `draft: true`. Post layout per `mockups/post.html`: `$ cat posts/<slug>.md` prompt, h1, frontmatter `<pre>` block, TOC, body with heading anchors, build-time syntax highlighting, prev/next, "All posts" link. Reading time computed at build. URL: `/posts/<slug>/`. One sample post for development, marked `draft: true` so it never ships. Post generator: `npm run new-post "Post title"`, a small dependency-free Node script that creates `src/posts/<slug>.md` (slug from the title: lowercase, ASCII, hyphens) with frontmatter `title`, `date` (today, YYYY-MM-DD), `tags: []`, `description: ""`, `draft: true`, and a skeleton body with two `## ` headings to fill in; it refuses to overwrite an existing file. The README's "how to add a post" mentions it. Not in scope: tag pages, comments, search, post images pipeline.
**Acceptance criteria:**
- [ ] Given a new `.md` file with valid frontmatter, when the site builds, then a page exists at `/posts/<slug>/` matching the mockup structure.
- [ ] Given `draft: true`, then the post is not built, not listed, not in prev/next or RSS.
- [ ] Given a post with missing `title` or `date`, then the build fails with a message naming the file.
- [ ] TOC lists every `h2` in order, links work; TOC is omitted when the post has fewer than 2 `h2`. Each `h2` has an id and a `#` anchor link with `aria-label`.
- [ ] Code blocks are highlighted in HTML at build time (no highlighting JS shipped), readable in light and dark with AA contrast, scroll horizontally in their own box and are keyboard-focusable (`tabindex="0"`).
- [ ] Prev/next link to the chronological neighbours; on the newest/oldest post the missing side shows the mockup's "none yet" text or is omitted (developer picks one, consistently).
- [ ] Text column max 68ch; serif body; mono only for metadata and code.
- [ ] A post page with a 1500-word body and 3 code blocks stays within B1; B2-B7 pass.
- [ ] Given `npm run new-post "Some title"`, then `src/posts/some-title.md` exists with valid frontmatter (`title`, today's `date`, `tags: []`, `description: ""`) and `draft: true`.
- [ ] Given the same title twice, then the second run exits with an error and the existing file is untouched.
- [ ] Given the generated file unchanged, when the site builds, then the build passes and the post is not published (draft).
- [ ] Given a title with accents, spaces and punctuation (e.g. `¿Qué pasa, Node.js?`), then the slug is clean (`que-pasa-node-js`).
**Dependencies:** T3 (SSG specifics from T1). **Analyst:** only to confirm the highlighter/TOC approach already chosen in T1.

### T6. Posts table on the home page, with empty state

**Why:** connects career and blog; mockup's `ls -lt` table.
**Scope:** home `#posts` section lists all published posts, newest first, columns date / title / tags / read. Tags are plain text (no tag pages). When there are 0 published posts, show a short empty-state line instead of the table (wording proposed by developer, approved by user, e.g. `total 0`). The "blog" nav item points to `/#posts`.
**Acceptance criteria:**
- [ ] Given N published posts, then the table has N rows sorted by date descending, matching the mockup.
- [ ] Given 0 published posts, then no empty table is rendered; the empty-state line is shown and the heading stays.
- [ ] Table wrapper scrolls horizontally on mobile inside its own box, is focusable and has `role="region"` + `aria-label`; headers use `<th scope="col">`.
- [ ] No placeholder titles from the mockup appear on the live site.
- [ ] B1 holds with 30 posts in the table.
**Dependencies:** T4, T5. **Analyst:** no.

### T7. RSS feed with full content

**Why:** the main way developers follow a personal blog; agreed in the brief.
**Scope:** `/rss.xml` (RSS 2.0 or Atom, whichever the T1 tool makes simplest) with full post HTML, absolute URLs; autodiscovery `<link rel="alternate">` in the head; RSS link in the footer (and in the home links row if the user keeps that row).
**Acceptance criteria:**
- [ ] Feed validates at https://validator.w3.org/feed/ with no errors.
- [ ] Each item has title, link, date, and full content; relative links/images inside posts are absolute.
- [ ] Drafts are excluded. With 0 posts the feed is still valid.
- [ ] A feed reader (any) subscribes from the home URL via autodiscovery.
**Dependencies:** T5. **Analyst:** no.

### T8. Meta tags, favicon and 404 page

**Why:** shared links on LinkedIn/Slack look right; broken URLs land somewhere useful.
**Scope:** per page `<title>`, `<meta name="description">` (post: from frontmatter), canonical URL, Open Graph title/description/url/type (no OG image in v1). Small favicon (inline SVG or tiny file). `404.html` in the site style with a link home (terminal nod allowed, e.g. `No such file or directory`).
**Acceptance criteria:**
- [ ] Every page has unique title + description; post pages use the post's `description`.
- [ ] Canonical and `og:url` are absolute `https://davids89.github.io/...` (single config value, so T11 changes one place).
- [ ] Visiting a non-existent path under the root shows the custom 404 with a working home link; /solo_hevy/ and /mysubs/ are unaffected.
- [ ] Favicon adds < 2 KB and no extra blocking request in the head beyond the stylesheet. B1-B7 pass on the 404.
**Dependencies:** T3. **Analyst:** no.

### T9. CI quality gate: size budget and broken links

**Why:** keeps the "light" promise automatically as posts pile up; a tester shouldn't measure by hand every time.
**Scope:** one small step in the existing workflow (no new service): fail the build if any built page's HTML + CSS > 50 KB or JS > 2 KB, or if any internal link/anchor is broken. External links not checked in CI.
**Acceptance criteria:**
- [ ] Given a page artificially pushed over 50 KB, then CI fails and names the page and its size.
- [ ] Given a broken internal link or `#anchor`, then CI fails and names it.
- [ ] Given the current site, then CI passes and deploy proceeds.
**Dependencies:** T2 (most useful after T6). **Analyst:** no.

### T10. First real post (content)

**Why:** the blog section is empty until this exists; owner is David, not the developer.
**Scope:** David writes one post; developer/tester only check it renders. Topic is David's choice.
**Acceptance criteria:**
- [ ] Published post passes T5 and T7 criteria and appears in the T6 table.
- [ ] Manual read-through by tester on mobile and desktop, light and dark.
**Dependencies:** T5. **Analyst:** no.

### T11. Custom domain (optional, undecided)

**Why:** only if the user wants a personal domain; not needed for launch.
**Scope:** buy/configure domain, Pages custom domain + HTTPS, update the base URL config (T8), check project pages.
**Acceptance criteria:**
- [ ] The domain serves the site over HTTPS; https://davids89.github.io/ redirects to it.
- [ ] Canonical, OG and RSS URLs use the new domain.
- [ ] Note for the user before doing it: a custom domain on the user site also moves project pages (/solo_hevy/, /mysubs/) under that domain; check both still load and the Solo Hevy PWA still works (its data lives per origin, so on a new origin the browser storage starts empty; export a backup first).
**Dependencies:** T2. **Analyst:** no (needs the user's decision).

---

## Out of scope for v1

- /now and /uses pages (agreed for a later version); their nav/home links are removed, not left as `#`.
- Search, comments, tag pages, separate blog archive page, pagination, newsletter.
- i18n / Spanish version.
- A third "auto" theme state in the toggle (toggle is light/dark; system preference applies until the first click).
- Analytics, OG images, post image pipeline, webmentions, view counters.
- CV PDF and avatar photo, unless the user approves them (then each is a small add-on to T4).

## Open decisions (content, not blocking any task start)

- Tagline: keep "I build payment backends that don't page anyone at 3am" or a plainer line. T4 ships the mockup text until decided.
- Optional "open to remote-first product companies in Ruby/Node, fintech and AI-product teams" line: add or not.
- Optional avatar (WebP/AVIF, ~96-128 px, 5-10 KB).
- CV PDF link: add or not; RSS link is in (T7).
- Custom domain (T11).

## Recommended first 3 tasks

1. T1 (analyst, can start now).
2. T2 (pipeline live early, verifies the project pages don't break before any design work).
3. T3 (shared shell), then T4 and T5 can go in parallel.
