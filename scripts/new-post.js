import { writeFileSync } from "node:fs";

const title = process.argv.slice(2).join(" ").trim();
const slug = title
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
if (!slug) {
  console.error('Usage: npm run new-post "Post title"');
  process.exit(1);
}

const file = new URL(`../src/posts/${slug}.md`, import.meta.url);
const today = new Date().toISOString().slice(0, 10);
const body = `---
title: ${JSON.stringify(title)}
date: ${today}
tags: []
description: ""
draft: true
---
Intro paragraph.

## First section

Write here.

## Second section

Write here.
`;
try {
  writeFileSync(file, body, { flag: "wx" });
} catch (e) {
  console.error(e.code === "EEXIST" ? `Already exists: src/posts/${slug}.md` : e.message);
  process.exit(1);
}
console.log(`Created src/posts/${slug}.md (draft: true)`);
