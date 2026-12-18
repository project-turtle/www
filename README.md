# turtleos.org

The landing page for [Turtle Shell](https://github.com/project-turtle/turtle-shell): a static
[Astro](https://astro.build) site deployed to GitHub Pages.

```sh
bun install
bun run dev      # fetches media, then starts the dev server
bun run build    # fetches media, then builds to dist/
bun run media -- --force   # re-download and re-encode every video
```

The build needs `ffmpeg` and `ffprobe` on `PATH`.

## Content

The page copy is hand-ported from the Turtle Shell README into
[`src/data/content.ts`](src/data/content.ts). When the README changes, update that file to match.

## Videos

The videos are not committed here. [`scripts/fetch-media.mjs`](scripts/fetch-media.mjs) downloads the VP9
masters from [`project-turtle/turtle-media`](https://github.com/project-turtle/turtle-media)
(`shell/masters/*.webm`) into `public/media/` (gitignored) and generates the following for each one:

| File | Purpose |
| --- | --- |
| `<name>.mp4` | H.264, CRF 26 (SSIM ≈ 0.99 against the master, about half its size). The first `<source>`, so most browsers play this file. |
| `<name>.webm` | The VP9 master. Fallback for browsers without an H.264 decoder, such as some Fedora Firefox builds. |
| `<name>.webp` | A poster frame taken 1 s into the clip. |
| `manifest.json` | The blob SHA (for caching) and pixel size of each video. The `<Video>` component reads it to reserve the right aspect ratio. |

The script only re-encodes videos whose SHA changed. If GitHub is unreachable, it falls back to the files
already in `public/media/`.

How the videos play ([`src/components/Video.astro`](src/components/Video.astro)):

- Muted and looping. Each video plays only while it is on screen and pauses when scrolled away.
- Has a pause button.
- `prefers-reduced-motion` turns off autoplay.
- Without JS, the video falls back to native controls.

To add a feature video, render it in `turtle-shell`'s media pipeline. Once it is published to `turtle-media`,
reference it by name in `content.ts`.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys to GitHub Pages:

- on every push to `main`
- once a day, so new videos in `turtle-media` show up without a commit here

`public/CNAME` sets the custom domain to `turtleos.org`. In the repo settings, set Pages → Source to
**GitHub Actions**.
