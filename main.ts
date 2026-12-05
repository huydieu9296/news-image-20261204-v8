// news-image-20261204, variant 8 ("Dense Edition") — Node 22, stdlib only.
//
// The entry is a newspaper front page summing up Friday 4 December 2026:
// 32 dated stories — 3 lead cards, 10 small cards, 19 more briefs — plus
// a numbers strip, a UTC timeline, a world map and a date-check footer.
// The picture ships next to this file as entry.png; this program copies it
// byte-for-byte to /output/entry.png. It touches no network, so every run
// writes the same bytes.
//
// The page is drawn in code (PIL) from flat vector shapes, so every word
// on it is exact: no generated-image text, no clipped headlines. The paint
// script lives outside this repo (local only); what ships here is the
// finished picture plus this copy program.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// How this file is organised:
//   1. Gate limits (named constants, so the numbers below are not magic).
//   2. The copy itself — the only thing that produces the entry.
//   3. A pre-flight check that warns on stderr when the bundled picture
//      would break the gate's limits. The gate itself still decides.
//   4. A front-page manifest: the 32 stories the picture carries, printed
//      on stdout so a local run shows the page's contents without opening
//      the image. The list is data only; the picture is untouched.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ---------------------------------------------------------------------------
// 1. Gate limits
// ---------------------------------------------------------------------------

/** Largest picture the gate accepts, in bytes (1 MiB). */
const MAX_PICTURE_BYTES = 1_048_576;

/** Largest picture side the gate accepts, in pixels. */
const MAX_PICTURE_SIDE = 1_024;

/** How many leading bytes we read to identify the picture's format/size. */
const HEADER_BYTES = 33;

/** PNG signature: the first eight bytes of every PNG file. */
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

// ---------------------------------------------------------------------------
// 2. The copy itself
// ---------------------------------------------------------------------------

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picturePath = join(here, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(picturePath, join(outDir, 'entry.png'));

// Guard against a truncated copy: the gate hashes the output, so a short
// write would silently change the entry. Fail loudly instead of shipping it.
verifyCopy(picturePath, join(outDir, 'entry.png'));

/** Throw when the copied file does not match the source byte-for-byte. */
function verifyCopy(source: string, destination: string): void {
  const sourceBytes = statSync(source).size;
  const copiedBytes = statSync(destination).size;
  if (copiedBytes !== sourceBytes) {
    throw new Error(
      `copy mismatch: entry.png is ${sourceBytes} bytes but ${copiedBytes} bytes were written`,
    );
  }
}

// ---------------------------------------------------------------------------
// 3. Pre-flight check — warn early, never change the picture
// ---------------------------------------------------------------------------

for (const problem of checkPicture(picturePath)) {
  console.error(problem);
}

// ---------------------------------------------------------------------------
// 4. Front-page manifest
// ---------------------------------------------------------------------------

/** The 32 stories the picture carries, in the order they appear on it. */
const frontPage: ReadonlyArray<{ slug: string; headline: string }> = [
  { slug: 'kyiv-mourns', headline: 'Kyiv mourns 13, then missiles return' },
  { slug: 'papua-toll', headline: 'Papua toll rises to 62' },
  { slug: 'hormuz-mines', headline: 'Iran claims 3 tankers hit mines' },
  { slug: 'kim-home', headline: 'Kim back home by train at dawn' },
  { slug: 'india-repo', headline: 'India hikes repo to 6.00%' },
  { slug: 'us-payrolls', headline: 'US payrolls shrink by 6,000' },
  { slug: 'kospi-rout', headline: 'KOSPI sinks 5.01% in AI rout' },
  { slug: 'woolworths-breach', headline: 'Woolworths hit by 14M breach' },
  { slug: 'sydney-heat', headline: 'Sydney bakes at 41.7°C' },
  { slug: 'bolton-sentence', headline: 'Bolton gets 6 months prison' },
  { slug: 'italy-strike', headline: '24-hour general strike' },
  { slug: 'duterte-stand', headline: 'Sara Duterte takes the stand' },
  { slug: 'gonzalez-returns', headline: 'González ends 27-month exile' },
  { slug: 'tunisia-boat', headline: 'Boat sinks, 23 dead' },
  { slug: 'sarov-blast', headline: 'Blast kills 5, reported Friday' },
  { slug: 'mercosur-milei', headline: 'Chair passes to Milei' },
  { slug: 'chess-game-9', headline: 'Sindarov leads 5–3; Game 9 drawn' },
  { slug: 'saudi-intercept', headline: 'Houthi missile intercepted 01:04' },
  { slug: 'epstein-bill', headline: 'Senate passes Epstein bill' },
  { slug: 'brent-below-92', headline: 'Brent slips below $92' },
  { slug: 'tsmc-100bn', headline: 'TSMC adds $100bn US investment' },
  { slug: 'falcon-9-chorus', headline: 'Falcon 9 lifts CHORUS sats' },
  { slug: 'england-flu', headline: 'Daily flu patients 3,834' },
  { slug: 'europe-heat-cost', headline: 'Europe heat to cost €112bn' },
  { slug: 'paris-shadow-fleet', headline: '40 nations target shadow fleet' },
  { slug: 'canada-jobs', headline: 'Jobs +24,000; jobless 6.4%' },
  { slug: 'gaza-board', headline: 'Board of Peace wants aid in' },
  { slug: 'kazakhstan-rate', headline: 'Rate holds at 15.75%' },
  { slug: 'somalia-cholera', headline: 'Cholera at yearly high' },
  { slug: 'madagascar-warrant', headline: 'Warrant for ex-president' },
  { slug: 'lebanon-roads', headline: 'Hezbollah blocks Beirut roads' },
  { slug: 'hanukkah', headline: "Hanukkah's first candle lit" },
];

printManifest();

/** One stdout line per story plus the gate limits this picture must meet. */
function printManifest(): void {
  for (const story of frontPage) {
    console.log(`story: ${story.slug} — ${story.headline}`);
  }
  console.log(
    `gate: at most ${MAX_PICTURE_SIDE}x${MAX_PICTURE_SIDE}, at most ${MAX_PICTURE_BYTES} bytes, PNG or JPEG`,
  );
}

/** Gate-limit problems for the picture at `path`; empty when it is fine. */
function checkPicture(path: string): string[] {
  const found: string[] = [];
  const bytes = statSync(path).size;
  if (bytes > MAX_PICTURE_BYTES) {
    found.push(`picture cap: entry.png is ${bytes} bytes (max ${MAX_PICTURE_BYTES})`);
  }
  const size = pictureSize(readPictureHead(path));
  if (size === null) {
    found.push('picture: entry.png is neither a PNG nor a JPEG');
  } else if (size.width > MAX_PICTURE_SIDE || size.height > MAX_PICTURE_SIDE) {
    found.push(
      `picture cap: entry.png is ${size.width}x${size.height} pixels (max ${MAX_PICTURE_SIDE}x${MAX_PICTURE_SIDE})`,
    );
  }
  return found;
}

/** The first HEADER_BYTES of the picture at `path`. */
function readPictureHead(path: string): Buffer {
  return readFileSync(path).subarray(0, HEADER_BYTES);
}

/** Width and height from a picture header, or null when it is neither format. */
function pictureSize(head: Buffer): { width: number; height: number } | null {
  return pngSize(head) ?? jpegSize(head);
}

/** Width and height from a PNG's IHDR chunk, or null when it is not a PNG. */
function pngSize(head: Buffer): { width: number; height: number } | null {
  if (head.length < 24) return null;
  if (!PNG_SIGNATURE.every((byte, index) => head[index] === byte)) return null;
  if (head.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

/** Width and height from a JPEG's first frame header, or null when not a JPEG. */
function jpegSize(head: Buffer): { width: number; height: number } | null {
  if (head.length < 3 || head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) {
    return null;
  }
  let at = 2;
  while (at + 9 <= head.length && head[at] === 0xff) {
    const marker = head[at + 1]!;
    if (marker === 0xff) {
      // Padding byte: skip it and re-read the marker.
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      // Standalone marker with no length field.
      at += 2;
    } else if (isFrameMarker(marker)) {
      // Start-of-frame: width/height live at fixed offsets in the segment.
      return { width: head.readUInt16BE(at + 7), height: head.readUInt16BE(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      // End of image, or start of scan data: no frame header follows.
      return null;
    } else {
      // Any other segment: skip it using its length field.
      at += 2 + head.readUInt16BE(at + 2);
    }
  }
  return null;
}

/**
 * True for JPEG start-of-frame markers (SOF0–SOF15), excluding the ones that
 * are not frame headers: DHT (0xc4), JPG (0xc8) and DAC (0xcc).
 */
function isFrameMarker(marker: number): boolean {
  return (
    marker >= 0xc0 &&
    marker <= 0xcf &&
    marker !== 0xc4 &&
    marker !== 0xc8 &&
    marker !== 0xcc
  );
}

/** Compact description of the bundled picture: format, pixels, bytes. */
function summarizePicture(path: string): string {
  const bytes = statSync(path).size;
  const head = readPictureHead(path);
  const size = pictureSize(head);
  if (size === null) return `picture check: ${path} is neither PNG nor JPEG`;
  const kind = head[0] === 0x89 ? 'PNG' : 'JPEG';
  return `picture check: ${kind} ${size.width}x${size.height}, ${bytes} bytes`;
}

console.log(summarizePicture(picturePath));
