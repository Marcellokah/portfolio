---
title: "This portfolio"
summary: "A personal site built with Astro: the scenes move with scrolling, in CSS, and it reads fine without JavaScript. Every release passes automatic gates."
role: "designer and developer, paired with AI agents"
period: "Dec 2026"
team: "solo"
stack: ["Astro", "TypeScript", "CSS", "Playwright", "axe-core", "Vitest", "GitHub Actions"]
status: "live"
order: 4
featured: true
confidential: false
cover: "../../../assets/shots/portfolio-v2-desktop.png"
coverAlt: "The opening view of this site in the dark theme: a black stage, a pendant lamp at the top, an ink-drawn figure in a long coat standing in its light, with my name in large letters on either side of it."
gallery:
  title: "Screenshots of the first version (v1)"
  items:
    - src: "../../../assets/shots/portfolio-v1-hero-desktop.png"
      alt: "A v1 opening screen: a black background, a ceiling fan with a lamp, a large grey \"ALMÁSI MARCELL\" title, a pen-and-ink figure in a long coat in front of it, and a contact card written as a code block at the bottom left."
      caption: "The opening screen: a ceiling fan, a pull-cord lamp, the contact card as code."
    - src: "../../../assets/shots/portfolio-v1-work-desktop.png"
      alt: "The v1 work section: case studies as filing folders, each with a typed case report next to it, the confidential client's name blacked out."
      caption: "The work as case files; the confidential client's name blacked out."
    - src: "../../../assets/shots/portfolio-v1-stack-desktop.png"
      alt: "The v1 stack section: index cards pinned to a corkboard, titled Frontend, Backend and Data and infra, in a typewriter face."
      caption: "The stack on index cards pinned to a corkboard."
    - src: "../../../assets/shots/portfolio-v1-exp-desktop.png"
      alt: "The v1 experience section: the jobs on a ruled notebook page, with the periods marked by dots in the margin."
      caption: "The career on a ruled notebook page."
    - src: "../../../assets/shots/portfolio-v1-contact-desktop.png"
      alt: "The v1 contact section: a pen-and-ink typewriter with \"Let's work together\" and the email address on the sheet in it."
      caption: "Contact: the typewriter types the sheet as you scroll."
    - src: "../../../assets/shots/portfolio-v1-case-desktop.png"
      alt: "A v1 case study laid out as a case file: a paper-clipped screenshot and \"Exhibits\" on the left, a typewritten fact sheet on the right."
      caption: "A case study as an open case file: exhibits on the left, fact sheet on the right."
    - src: "../../../assets/shots/portfolio-v1-hero-mobile.png"
      alt: "The v1 opening screen on mobile: a framed menu at the top, below it the lamp, the name and the pen-and-ink figure."
      caption: "The opening screen on mobile."
    - src: "../../../assets/shots/portfolio-v1-case-mobile.png"
      alt: "A v1 case study on mobile: a \"Case 02\" tab, a \"live\" stamp, then the title and the fact sheet."
      caption: "A case study on mobile, with its stamp."
links:
  - label: "Source code on GitHub"
    href: "https://github.com/Marcellokah/portfolio"
  - label: "My first portfolio, in 3D (2023)"
    href: "https://marcell-almasi.netlify.app/"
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

A striking site that is still fast, and works with a screen reader and without JavaScript. My [old 3D portfolio](/en/work/portfolio-3d) was the opposite. This is the second version, after the first, comic-book noir one (v1). Screenshots of v1 are in the carousel below.

## What I built

- **Scenes driven by scrolling, using the browser's own animation engine.** The name splits, the light narrows, the stack layers pull apart: all of it CSS scroll-driven animation (`animation-timeline`), only `transform` and `opacity`, no JavaScript. With reduced motion or a short viewport everything appears in its final state as plain flowing content.
- **Images drawn in code.** The lamp, the exploded stack and the device frames are SVG and CSS; the only drawing is the figure.
- **Content from collections.** The case studies are bilingual Markdown files checked against a schema: a confidential project, for instance, cannot carry an image.
- **A confidentiality gate.** After the build a script scans the finished site and stops if a forbidden word (a client or an internal system name) slipped in.
- **Gates before release.** Type checks, unit and browser tests at four widths, axe accessibility checks in both themes, and a size budget.

## What I learned

That rich motion and a fast site are not enemies, as long as the compositor carries the motion instead of the main thread. Most of the work was not the animation, but making sure everything is there without it.
