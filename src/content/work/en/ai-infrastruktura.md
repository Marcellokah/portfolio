---
title: "AI developer infrastructure for a government system team"
summary: "Mandatory gates, read-backs and AI-agent workflows around a low-code platform that does not report its own failures."
role: "developer, owner of the automation"
period: "2026 – ongoing"
team: "a team of three (my part below)"
stack: ["Claude Code", "Node.js", "GitHub Actions", "MCP", "Slack API", "Kubernetes"]
status: "live"
order: 1
featured: true
confidential: true
links:
  - label: "Kibana log-search MCP server on GitHub"
    href: "https://github.com/Marcellokah/kibana-log-mcp"
  - label: "Read-only Kubernetes MCP launcher on GitHub"
    href: "https://github.com/Marcellokah/k8s-readonly-mcp-launcher"
diagram: pipeline
flow:
  - { step: "Ticket", note: "The task in Jira: description, estimate, acceptance case." }
  - { step: "Agent and skill", note: "Claude Code with the ticket type's own skill, so every machine runs the same steps." }
  - { step: "Reading", note: "Read-only MCP servers: cluster, logs, database. Large output stays in a subagent." }
  - { step: "Writing with approval", gate: true, note: "Through the platform's own endpoint; a backup before, a read-back after." }
  - { step: "Gates", gate: true, note: "Form, dropdown and process validators, then a log check." }
  - { step: "PR", note: "From a labelled issue the author's machine opens a PR, another machine reviews it, merging stays manual." }
metrics:
  - value: "4"
    label: "AI skills for the Jira workflows (development, bug report, platform QA, platform ticket)"
    source: "author of each skill file's first commit"
    measuredAt: 2026-12-11
  - value: "5"
    label: "tools of my own: PR automation, daily digest, CSS gate, Slack app, a safe launcher for the Kubernetes MCP"
    source: "git log --diff-filter=A, internal repo"
    measuredAt: 2026-12-11
---

## The problem

The team builds on a low-code platform that hides most of its failures: a save reports success and the data never arrives; the file in the repository is not what runs; the cache serves something other than what is in the database. In that environment an AI agent is no better than a person if it trusts the HTTP response just the same.

## The approach

We did not make the agent smarter; we made its environment stricter:

- **Mandatory gates**: they run after every save, and the gate decides, not a self-review.
- **Read-backs**: a change is done only when the content the running system serves has changed too.
- **Written workflows** for the common tasks, so they run the same way on every machine.

## My part

- **Automated PR flow**: from a labelled issue the author's machine opens a PR, another machine reviews it and takes fixes back; the merge stays manual. A dependency-free Node tool with tests.
- **Four AI skills for the Jira workflows**: developing a ticket, filing a bug, QA for a platform fix and writing a platform ticket. Each writes to Jira only from an approved draft, never on its own.
- **CSS gate**: checks styles with the platform's own CSS processor before saving, because one bad comment could take the whole portal down.
- **Daily digest** to the team channel from Jira, the database and git, on a schedule.
- **My own Kibana log-search MCP server**, a **read-only launcher** for the open-source Kubernetes MCP (the token never lands in the kubeconfig), and two subagents (database reads, running the gates), so large output does not flood the main conversation.

## What I learned

An agent is as reliable as its gates. Most of the time went not into writing code but into measuring where the platform lies, and writing that down so the next run already knows.
