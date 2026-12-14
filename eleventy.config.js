import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import anchor from "markdown-it-anchor";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPlugin(syntaxHighlight, { preAttributes: { tabindex: 0 } });
  eleventyConfig.amendLibrary("md", (md) =>
    md.use(anchor, {
      level: 2,
      permalink: anchor.permalink.linkInsideHeader({
        class: "anchor",
        symbol: "#",
        placement: "after",
        space: false,
        ariaHidden: false,
        renderAttrs: () => ({ "aria-label": "Link to this section" }),
      }),
    })
  );

  // Posts: drafts are skipped on build (shown on `npm run dev`), and title/date are required.
  eleventyConfig.addPreprocessor("posts", "md", (data) => {
    if (!data.page.inputPath.includes("/posts/")) return;
    if (data.draft && process.env.ELEVENTY_RUN_MODE !== "serve") return false;
    for (const key of ["title", "date"]) {
      if (!data[key]) throw new Error(`${data.page.inputPath}: missing ${key} in frontmatter`);
    }
  });

  eleventyConfig.addCollection("posts", (api) => api.getFilteredByGlob("src/posts/*.md"));

  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("rfc822", (d) => new Date(d).toUTCString());
  // Make root-relative href/src absolute (for the feed).
  eleventyConfig.addFilter("absolutize", (html, base, url) =>
    html.replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`).replace(/href="#/g, `href="${base}${url}#`)
      .replaceAll("]]>", "]]]]><![CDATA[>")); // keep CDATA from closing early
  // ponytail: 230 wpm over all text (code included); tune if it feels off.
  eleventyConfig.addFilter("readingTime", (html) => {
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 230));
  });
  // Table of contents from the rendered h2s; empty when fewer than 2.
  eleventyConfig.addFilter("toc", (html) => {
    const items = [...html.matchAll(/<h2 id="([^"]+)"[^>]*>(.*?)<a class="anchor"/g)];
    if (items.length < 2) return "";
    const lis = items.map(([, id, text]) => `<li><a href="#${id}">${text}</a></li>`).join("");
    return `<details class="toc" open><summary>Table of contents</summary><nav aria-label="Table of contents"><ol>${lis}</ol></nav></details>`;
  });

  // Only src/ is built, so docs/ and mockups/ never reach the output.
  return { dir: { input: "src", output: "_site" } };
}
