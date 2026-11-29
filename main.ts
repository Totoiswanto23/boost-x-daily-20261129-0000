// Boost X entry (29 Nov 2026): 4 quote posts by @Alesazalinarafa, each quoting a
// different @makefunai pool post, each carrying @makefunai and the play code
// makefun-melon-gumdrop-spatula. This program validates POSTS.json (1-4 post
// addresses, all https://x.com/<handle>/status/<id>) and copies it to
// /output/POSTS.json, where the gate reads it. That is all the program does.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POSTS_PATH = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(POSTS_PATH, 'utf8');
const data = JSON.parse(raw) as unknown;
if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1-4 posts, found ${posts.length}`);
  process.exit(1);
}
for (const p of posts) {
  if (typeof p !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(p)) {
    console.error(`Not an X post address: ${String(p)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(POSTS_PATH, join(OUTPUT_DIR, 'POSTS.json'));
  console.log(`Copied ${posts.length} post address(es) to ${join(OUTPUT_DIR, 'POSTS.json')}`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
