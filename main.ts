// Entry list checker for a daily Boost X bounty submission.
//
// Reads POSTS.json, which must hold an object shaped like
//   { "posts": ["https://…", …] }
// with between one and four post URLs. Every URL has to be a
// non-empty string and no URL may appear twice. When the list
// is sound the posts are printed as a numbered rundown followed
// by the total, and the process exits with status 0. Anything
// malformed is reported on stderr with a non-zero exit instead.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_POSTS = 4;

function fail(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

function loadPosts(): string[] {
  const here = dirname(fileURLToPath(import.meta.url));
  const file = join(here, "POSTS.json");

  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    fail("the file could not be read");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("the file does not contain valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail('expected an object with a "posts" array');
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array of URLs');
  }
  if (posts.length === 0) {
    fail('"posts" is empty; at least one post is required');
  }
  if (posts.length > MAX_POSTS) {
    fail(`"posts" holds ${posts.length} entries; at most ${MAX_POSTS} are allowed`);
  }

  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== "string" || entry.trim() === "") {
      fail("every post must be a non-empty URL string");
    }
    const url = entry.trim();
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      fail(`not a valid URL: ${url}`);
    }
    if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
      fail(`post URL must use http or https: ${url}`);
    }
    if (seen.has(url)) {
      fail(`duplicate post URL: ${url}`);
    }
    seen.add(url);
  }

  return [...seen];
}

const posts = loadPosts();
posts.forEach((url, index) => {
  console.log(`${index + 1}. ${url}`);
});
console.log(
  `total: ${posts.length} ${posts.length === 1 ? "post" : "posts"} — entry list is ready`,
);
