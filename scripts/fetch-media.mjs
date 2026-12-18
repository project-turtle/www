#!/usr/bin/env node
// Downloads the VP9 video masters from project-turtle/turtle-media and derives
// web assets from them into public/media/:
//   <name>.webm  – the master, as-is (primary source)
//   <name>.mp4   – H.264 fallback for browsers without VP9 (older iOS Safari)
//   <name>.webp  – poster frame shown before playback / for reduced motion
//
// public/media/manifest.json records each video's blob SHA and pixel size; the
// site reads it so every <video> reserves the right aspect ratio (the clips are
// not all 16:9). Re-runs only redo videos whose SHA changed. If GitHub is unreachable and every asset already exists, the build
// continues with what is on disk.
//
// Usage: node scripts/fetch-media.mjs [--force]

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REPO = "project-turtle/turtle-media";
const BRANCH = "main";
const MASTERS_DIR = "shell/masters/";
const OUT = join(import.meta.dirname, "..", "public", "media");
const MANIFEST = join(OUT, "manifest.json");
const POSTER_AT = "1.0"; // seconds into the clip; the first frame is often mid-transition
const force = process.argv.includes("--force");

mkdirSync(OUT, { recursive: true });

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const outputs = (name) => ["webm", "mp4", "webp"].map((ext) => join(OUT, `${name}.${ext}`));

function ffmpeg(args) {
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
}

async function listMasters() {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} ${res.statusText}`);
  const { tree } = await res.json();
  return tree
    .filter((t) => t.type === "blob" && t.path.startsWith(MASTERS_DIR) && t.path.endsWith(".webm"))
    .map((t) => ({ name: t.path.slice(MASTERS_DIR.length, -".webm".length), path: t.path, sha: t.sha }));
}

let masters;
try {
  masters = await listMasters();
} catch (err) {
  const cached = Object.keys(manifest);
  if (cached.length && cached.every((n) => outputs(n).every(existsSync))) {
    console.warn(`media: could not reach GitHub (${err.message}); using ${cached.length} cached videos`);
    process.exit(0);
  }
  console.error(`media: could not list ${REPO} and no complete cache exists: ${err.message}`);
  process.exit(1);
}

for (const { name, path, sha } of masters) {
  const [webm, mp4, poster] = outputs(name);
  if (!force && manifest[name]?.sha === sha && [webm, mp4, poster].every(existsSync)) {
    console.log(`media: ${name} up to date`);
    continue;
  }

  console.log(`media: ${name} — downloading`);
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${BRANCH}/${path}`);
  if (!res.ok) throw new Error(`download ${path}: ${res.status}`);
  writeFileSync(webm, Buffer.from(await res.arrayBuffer()));

  console.log(`media: ${name} — encoding mp4 + poster`);
  ffmpeg(["-i", webm, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "26",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4]);
  ffmpeg(["-ss", POSTER_AT, "-i", webm, "-frames:v", "1", "-c:v", "libwebp", "-quality", "82", poster]);

  const [width, height] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0",
    "-show_entries", "stream=width,height", "-of", "csv=p=0", webm], { encoding: "utf8" })
    .trim().split(",").map(Number);

  manifest[name] = { sha, width, height };
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
}

console.log(`media: ${masters.length} videos ready in public/media/`);
