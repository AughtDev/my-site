# Writing a post

Every post on the site, in Blog, Projects or Research, uses the same format.

## Where the file goes

```
content/<section>/<slug>.md          a post with no media of its own
content/<section>/<slug>/index.md    a post with images, GIFs or clips beside it
```

`<section>` is `blog`, `projects` or `research`. The slug becomes the URL:
`content/projects/leibniz-intro/index.md` is served at `/projects/leibniz-intro`.

## Frontmatter

```yaml
---
title: "How I killed 3 reading apps with one stone"
date: 2026-12-14
description: One line shown under the title in lists.
project: leibniz            # groups the post; must match a key in content/projects.yaml
tags: [llms, rl]            # topics / fields, shown on the row
thumbnail: cover.png        # optional: hover preview, link previews, Substack
ai_assisted: "diagrams and the code samples"   # optional: shown as a note at the top
draft: true                 # optional: visible in `npm run dev`, hidden on the live site
---
```

- `date` sets the order. Inside a project, posts run oldest first, so the first post is the introduction.
- A new project needs one entry in `content/projects.yaml` (name, one-liner, links).
- Posts in Projects and Research without a `project` are listed under "Other".

## Media

| Want | Write |
| --- | --- |
| Image or GIF | `![alt text](demo.gif)` |
| Caption | `![alt text](demo.gif "The caption")` |
| Short clip (plays like a GIF, smaller file) | `![alt text](clip.mp4)` |
| Diagram | a fenced code block with language `mermaid` |
| Side-by-side images | a table row with one image per cell |
| Embed (YouTube etc.) | paste the `<iframe>` HTML |

Relative paths point at the post's own folder. Keep clips short and small (under ~10 MB).
To turn a GIF into a much smaller MP4:

```
ffmpeg -i demo.gif -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" demo.mp4
```

New media files are picked up when `npm run dev` starts; run `npm run media` to copy them without restarting.

## Marking AI-generated passages

```
> [!ai]
> This paragraph was written by an LLM.
```

Also available: `[!note]`, `[!tip]`, `[!warning]`.

## Publishing

`npm run dev` to preview at http://localhost:3000, then commit and push to `master`; Vercel deploys in about a minute.
