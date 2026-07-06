# AGENTS.md

## Project Overview

Relay is a Customer Success & Operations Workspace MVP for small businesses.
It should help teams manage customers, support tickets, follow-ups, operational
tasks, activity notes, and basic service metrics from a clean dashboard-first
SaaS experience.

This repository is intended to become a portfolio-quality SaaS application using:

- Next.js
- Node.js
- PostgreSQL
- Tailwind CSS
- Supabase Auth

Do not scaffold the app, install dependencies, or introduce tooling unless the
user explicitly asks for that work.

## Product Principles

- Prioritize practical customer success and operations workflows over flashy UI.
- Keep the first screen dashboard-focused, with fast access to customers,
  tickets, tasks, notes, and metrics.
- Design for small business users who need clarity, speed, and reliability.
- Keep layouts mobile-responsive from the start.
- Treat customers, tickets, tasks, notes, and metrics as core product concepts.
- Future feature areas may include email integrations, analytics, workflow
  automations, and team collaboration, but do not build them until requested.

## Engineering Principles

- Preserve a clean, portfolio-quality SaaS architecture.
- Prefer simple, maintainable MVP features over broad or complex systems.
- Avoid overengineering, premature abstractions, and unnecessary frameworks.
- Keep changes small, reviewable, and easy to reason about.
- Use clear naming, readable code, and predictable file organization.
- Follow the existing project structure and conventions once they exist.
- Add comments only when they clarify non-obvious behavior.
- Avoid rewriting large parts of the app unless the user explicitly asks.
- Avoid adding AI features unless the user explicitly requests them.

## Stack Guidance

- Use Next.js conventions for routing, server/client boundaries, and data
  loading once the app is scaffolded.
- Use Tailwind CSS for styling, favoring restrained SaaS interface patterns.
- Use Supabase Auth for authentication when auth is requested.
- Use PostgreSQL as the source of truth for application data.
- Keep database schemas understandable and aligned to product concepts.
- Include setup notes whenever adding new tools, services, dependencies,
  migrations, or environment variables.

## UI Guidance

- Build usable product screens, not marketing pages, unless requested.
- Favor dense but readable dashboard, table, detail, and workflow views.
- Use cards only where they help group repeated entities or focused panels.
- Keep navigation predictable and product-oriented.
- Make status, ownership, due dates, priority, and recent activity easy to scan.
- Ensure mobile layouts remain usable for core workflows.

## Change Discipline

- Make the smallest safe change that satisfies the request.
- Do not create unrelated files.
- Do not install dependencies unless explicitly asked.
- Do not deploy or push changes.
- Do not introduce background jobs, queues, integrations, or analytics unless
  they are part of the current request.
- Keep documentation current when behavior, setup, or dependencies change.

## Reporting Expectations

When finishing work, report:

- Changed files.
- What changed and why.
- Tests or checks run.
- Any risks, assumptions, or limitations.
- Anything that needs human review or follow-up.

If no tests were run, say so clearly and explain why.
