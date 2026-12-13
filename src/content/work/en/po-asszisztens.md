---
title: "AI assistant for product owners"
summary: "A plain-language helper for non-developers: status reports, change-request classification and ticket drafts from Jira and the system's own data."
role: "developer"
period: "Oct 2026 – ongoing"
team: "solo, with feedback from the product owners"
stack: ["Claude Code", "Jira API", "Confluence API", "Python", "GitHub Actions"]
status: "live"
order: 5
featured: true
confidential: true
links: []
diagram: chat
flow:
  - { step: "Question", note: "The product owner asks in plain language." }
  - { step: "Sources", note: "Jira, Confluence and the system's own data." }
  - { step: "Draft", note: "A status report, a change-request classification or a ticket draft with a duplicate search." }
  - { step: "Approval", gate: true, note: "The product owner reviews it; nothing reaches Jira without approval." }
  - { step: "Jira", note: "A label or a new ticket, linked to the related tickets." }
metrics: []
---

## Why

Product owners spend a lot of time piecing together from Jira and the system where an area stands, and whether a request is a new requirement or a clarification. These questions can be asked in plain language, and their answers come from sources that can be checked.

## What it does

- **Status reports** in Word and Excel, with charts: what is done, in progress, or not started.
- **Change-request classification** against the agreed rules, with a report; it labels Jira only after approval.
- **Ticket drafts** with duplicate search and links to related tickets; they reach Jira only after approval.
- **Answers with sources** about how the system works, so the product owner can verify them.

## What mattered

The users are not developers, so installation is one step, updates are automatic, and errors come back as readable sentences. When it cannot do something yet, it says so and offers to pass it on as a suggestion.
