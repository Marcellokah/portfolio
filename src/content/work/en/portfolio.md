---
title: "This portfolio"
summary: "A personal site built with Astro: the scenes move with scrolling, in CSS, and it reads fine without JavaScript. Every release passes automatic gates."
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
    label: "everything downloaded for the first screen, in 9 requests, font and hero drawing included"
    source: "own measurement with Playwright, 1440 × 900, reduced motion"
    measuredAt: 2026-12-13
  - value: "100"
    label: "Lighthouse performance on the home page, mobile profile; accessibility, best practices and SEO also at 100"
    source: "Lighthouse 12, three consecutive runs, local build"
    measuredAt: 2026-12-13
  - value: "≈ 870"
    label: "browser tests across four screen widths, with axe checks in both themes"
    source: "Playwright run in verify.sh"
    measuredAt: 2026-12-14
---

## The brief

A striking site that is still fast, and works with a screen reader and without JavaScript. My [old 3D portfolio](/en/work/portfolio-3d) was the opposite. This is the second version, after the first, comic-book noir one (v1). This is what v1 looked like:

![The v1 opening screen: a black background, a ceiling fan with a lamp, a large grey "ALMÁSI MARCELL" title, a pen-and-ink figure in a long coat in front of it, and a contact card written as a code block at the bottom left.](../../../assets/shots/portfolio-v1-hero-desktop.png)

![The v1 opening screen on mobile.](../../../assets/shots/portfolio-v1-hero-mobile.png)

![A v1 case study laid out as a case file: a paper-clipped screenshot and "Exhibits" on the left, a typewritten fact sheet on the right.](../../../assets/shots/portfolio-v1-case-desktop.png)

## What I built

- **Scenes driven by scrolling, using the browser's own animation engine.** The name splits, the light narrows, the stack layers pull apart: all of it CSS scroll-driven animation (`animation-timeline`), only `transform` and `opacity`, no JavaScript. With reduced motion or a short viewport everything appears in its final state as plain flowing content.
- **Images drawn in code.** The lamp, the exploded stack and the device frames are SVG and CSS; the only drawing is the figure.
- **Content from collections.** The case studies are bilingual Markdown files checked against a schema: a confidential project, for instance, cannot carry an image.
- **A confidentiality gate.** After the build a script scans the finished site and stops if a forbidden word (a client or an internal system name) slipped in.
- **Gates before release.** Type checks, unit and browser tests at four widths, axe accessibility checks in both themes, and a size budget.

## What I learned

That rich motion and a fast site are not enemies, as long as the compositor carries the motion instead of the main thread. Most of the work was not the animation, but making sure everything is there without it.
