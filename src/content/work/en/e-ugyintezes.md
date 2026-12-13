---
title: "Government e-services portal"
summary: "My day job: building a government case-handling portal on a low-code platform, with a public-facing and an internal interface."
role: "full-stack developer"
period: "2026 – ongoing"
team: "a development team of three"
stack: ["Vue", "Node.js", "MariaDB", "MongoDB", "Kubernetes", "low-code platform"]
status: "in-progress"
order: 4
featured: true
confidential: true
links: []
diagram: lanes
flow:
  - { step: "Application", lane: "Public interface", note: "The client submits it electronically in the public interface." }
  - { step: "Worksheet", lane: "Office interface", note: "The office processes it on a worksheet, following the platform's workflows." }
  - { step: "Decision", lane: "Office interface", note: "The decision becomes a register entry." }
  - { step: "Issued document", lane: "Office interface", note: "The decision produces an officially issued document." }
  - { step: "Read-back", lane: "Development", gate: true, note: "After every change I check what the running system actually serves, and read the logs." }
metrics: []
---

## What it is

An authority's case-handling portal: clients submit applications online, staff process them on worksheets, and decisions become register entries and signed documents. The system is built on a low-code platform: forms, processes, custom Vue components and SQL queries working together.

## The challenge

The platform gives a lot out of the box but says little about itself. The costliest bugs are silent: a save reports success, a dropdown stays empty, a cache serves old content. The cause is often in the platform rather than the application, and there it can only be reported, not fixed.

## How I work with it

- I start from the platform's source, not its documentation: I measure the behaviour and write down what I find.
- After every change I read back what the running system actually serves, and check the logs.
- I turn repeated work into written workflows and tools; the team's [AI developer infrastructure](/en/work/ai-infrastruktura) grew out of this.
- I treat accessibility and user-facing copy as seriously as a failing save.

The client's and the system's details are confidential, so there are no screenshots here.
