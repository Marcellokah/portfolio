---
title: "This portfolio"
summary: "A noir personal site built with Astro: ink-drawn scenes, yet fast, accessible and readable without JavaScript."
role: "designer and developer, paired with AI agents"
period: "Dec 2026 – ongoing"
team: "solo"
stack: ["Astro", "TypeScript", "CSS", "Playwright", "axe-core", "Vitest", "GitHub Actions"]
status: "in-progress"
order: 3
featured: true
confidential: false
cover: "../../../assets/shots/portfolio-noir-desktop.png"
coverAlt: "The opening view of this site: a dark room with a ceiling fan, a huge grey “Almási Marcell” title, an ink-drawn figure in a coat in front of it, and a line of data typed as code in the bottom left corner."
links:
  - label: "Source code on GitHub"
    href: "https://github.com/Marcellokah/portfolio"
metrics:
  - value: "≈ 65 KB"
    label: "everything downloaded for the first screen, in 19 requests (the old 3D portfolio was ≈ 25 MB)"
    source: "own measurement with Playwright, 1440 × 900, reduced motion"
    measuredAt: 2026-12-12
  - value: "99–100"
    label: "Lighthouse performance on the home page; accessibility, best practices and SEO at 100"
    source: "Lighthouse 12, three runs"
    measuredAt: 2026-12-12
  - value: "≈ 640"
    label: "browser tests across four screen widths, with axe checks"
    source: "Playwright run in verify.sh"
    measuredAt: 2026-12-12
---

## The brief

A site people remember, without being slow or working only on a screen. My old 3D portfolio was the opposite: impressive, but with a 25 MB home page that search engines saw as empty.

## What I built

- **Scenes driven by scrolling, not video.** The hero, the about desk and the contact window are layers of ink drawings; the motion is a few lines of CSS and a small script. With reduced motion everything is a still image, and the background motion can be paused with one button.
- **Content from collections.** The case studies are bilingual Markdown files checked against a schema: a confidential project, for instance, cannot carry an image.
- **A confidentiality gate.** After the build a script scans the finished site and stops if a forbidden word (a client or an internal system name) slipped in.
- **Gates before release.** Type checks, unit and browser tests at four widths, axe accessibility checks and a size budget: the home page stays under 100 KB without fonts and images.

## What I learned

That a distinctive design and a fast site are not enemies, as long as images sit below the fold, fonts are subset, and motion follows the scroll instead of burning the processor.
