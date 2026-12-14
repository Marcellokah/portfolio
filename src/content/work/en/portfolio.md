---
title: "This portfolio"
summary: "A monochrome, keynote-style personal site built with Astro: scroll-driven scenes, yet fast, accessible and readable without JavaScript."
role: "designer and developer, paired with AI agents"
period: "Dec 2026 – ongoing"
team: "solo"
stack: ["Astro", "TypeScript", "CSS", "Playwright", "axe-core", "Vitest", "GitHub Actions"]
status: "in-progress"
order: 4
featured: true
confidential: false
cover: "../../../assets/shots/portfolio-v2-desktop.png"
coverAlt: "The opening view of this site in the dark theme: a black stage, a pendant lamp at the top, an ink-drawn figure in a long coat standing in its light, with a large “Marcell Almási” title on either side."
links:
  - label: "Source code on GitHub"
    href: "https://github.com/Marcellokah/portfolio"
metrics:
  - value: "≈ 140 KB"
    label: "everything downloaded for the first screen, in 9 requests, font and hero drawing included (the old 3D portfolio was ≈ 25 MB)"
    source: "own measurement with Playwright, 1440 × 900, reduced motion"
    measuredAt: 2026-12-13
  - value: "100"
    label: "Lighthouse performance on the home page, mobile profile; accessibility, best practices and SEO also at 100"
    source: "Lighthouse 12, three consecutive runs, local build"
    measuredAt: 2026-12-13
  - value: "≈ 770"
    label: "browser tests across four screen widths, with axe checks in both themes"
    source: "Playwright run in verify.sh"
    measuredAt: 2026-12-13
---

## The brief

A site people remember, without being slow or working only on a screen. My old 3D portfolio was the opposite: impressive, but with a 25 MB home page that search engines saw as empty. The first noir version (v1) was already fast but came out too comic-book; this is the second (v2).

## What I built

- **Scenes driven by scrolling, using the browser's own animation engine.** The name splits, the light narrows, the stack layers pull apart: all of it CSS scroll-driven animation (`animation-timeline`), only `transform` and `opacity`, no JavaScript. With reduced motion or a short viewport everything appears in its final state as plain flowing content.
- **Images drawn in code.** The lamp, the exploded stack and the device frames are SVG and CSS; the only drawing is the figure.
- **Content from collections.** The case studies are bilingual Markdown files checked against a schema: a confidential project, for instance, cannot carry an image.
- **A confidentiality gate.** After the build a script scans the finished site and stops if a forbidden word (a client or an internal system name) slipped in.
- **Gates before release.** Type checks, unit and browser tests at four widths, axe accessibility checks in both themes, and a size budget.

## What I learned

That rich motion and a fast site are not enemies, as long as the compositor carries the motion instead of the main thread. Most of the work was not the animation, but making sure everything is there without it.
