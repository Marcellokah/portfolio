---
title: "Rebuilding spartancode.hu"
summary: "Replacing the company WordPress site with Laravel 13: bilingual, accessible, with a self-managed careers module, deployed to hosting without a shell."
role: "lead developer"
period: "Nov – Dec 2026"
team: "solo, with a few small contributions from colleagues"
stack: ["Laravel 13", "PHP 8.5", "Blade", "Tailwind CSS 4", "Alpine.js", "MariaDB", "Keycloak", "GitLab CI"]
status: "live"
order: 2
featured: true
confidential: false
cover: "../../../assets/shots/spartancode-hu-dark-desktop.png"
coverAlt: "The spartancode.hu home page in dark theme on desktop: a large headline about complex business challenges, three cards below, a green line graphic on the right."
links:
  - label: "spartancode.hu"
    href: "https://spartancode.hu"
metrics:
  - value: "10"
    label: "releases up to the first live version and after"
    source: "git tag v*, spartancode.hu repo"
    measuredAt: 2026-12-11
  - value: "239"
    label: "automated test cases (unit, feature, browser)"
    source: "count of Pest cases under tests/"
    measuredAt: 2026-12-11
---

## The brief

Replace the company's old WordPress site with a faster, maintainable one, where HR manages job openings themselves and applications, CV included, go straight into the HR system.

## The constraint that decided everything

The hosting is shared and has **no shell**: no SSH, no `composer`, no `php artisan`, only FTPS. That shaped the architecture:

- CI does every build; only finished files reach the server;
- the deploy runs migrations and cache clearing through a token-protected endpoint, then a smoke test;
- background work (retrying delivery, refreshing the job list, deleting expired CVs) is started by the host's cron;
- a release starts from a version tag and can be rolled back.

## What I built

- **A bilingual site** (Hungarian by default, English under `/en`) with light and dark themes.
- **A careers module**: self-managed positions, an application form with CV upload, an email to HR and delivery to the HR system's API; if delivery fails, cron retries it.
- **An admin area** with Keycloak sign-in (OIDC + PKCE) and role-based access.
- **Accessibility** and performance as release conditions, not as later fixes.

![The spartancode.hu home page in light theme on mobile.](../../../assets/shots/spartancode-hu-light-mobile.png)

## What I learned

Tight hosting is a good design constraint: with no shell, every step has to be automatic, repeatable and reversible. I wrote the README for whoever takes over operations.
