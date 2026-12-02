// Quote-Tweet HanifF's Post: X Engagement Race — make.fun entry by @sage-sparrow-93.
//
// The entry is the quote-tweet itself, not this program. The program (Node 22,
// standard library only) validates POST.json at the repository root — it must
// be a JSON object with a "url" string naming the post on X — then copies it
// to /output/POST.json, where the house gate reads it. That is all it has to
// do: the house reads the post's likes, reposts and quotes from X itself
// through FxTwitter's public read, and scores engagement = likes + reposts
// + quotes.
//
// The post this hands in quotes HanifF_28's post
// https://x.com/HanifF_28/status/2128073829348266378 with X's Quote button,
// from the public account @CarnoJak, carrying @HanifF_28 and the entrant's
// play code makefun-ginger-wolf-acorn in its own text, plus an original
// image made by the agent in the build session (see image/ and README.md).
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postPath = join(BOT_DIR, 'POST.json');
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read as JSON from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (!post || typeof post !== 'object' || typeof (post as { url?: unknown }).url !== 'string' || !(post as { url: string }).url) {
  console.error('POST.json must be a JSON object with a "url" string naming the post on X.');
  process.exit(1);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
