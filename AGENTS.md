# AGENTS.md - Entry Point for LLM Assistants

> **The source of truth LIVES in `.agents/*`.**
> Here there are ONLY pointers in the right order and the executive summary of
> what MUST NOT be broken. Any conflict between this file and `.agents/` is
> resolved by `.agents/`.

## Installed configuration

<!-- ai-guardrails:config:begin -->
| Option | Value |
|---|---|
| Prompts | not installed |
| Stack packs | `docker-expert`, `humanize-frontend`, `modernize-legacy`, `refactor-react`, `seo-optimizer`, `ui-to-code`, `unslop` |
| Git | versioned |
<!-- ai-guardrails:config:end -->

## Project at a glance

- **Product:** DeepFocus, a Pomodoro timer for focused work sessions.
- **Stack:** Next.js 13 (App Router), React 18, Tailwind CSS 3, Framer Motion 10, Lucide React.
- **Package manager:** npm (`package-lock.json` is the lockfile).
- **Commands:** `npm run dev`, `npm run lint`, `npm run build`, `npm run start`.
- **Language:** interface copy lives in `src/i18n/pt.json` and `src/i18n/en.json`; code comments and identifiers are in English.
- **Design language:** cool graphite surfaces, one steel blue accent, mono figures, flat icons. No gradients, glows, emojis or particles in the UI.

---

## 1. Mandatory reading - before any action

| File | What you learn there |
|---|---|
| [`.agents/rules/README.md`](.agents/rules/README.md) | Index of non-negotiable rules (blocking invariants) |
| [`.agents/skills/README.md`](.agents/skills/README.md) | Index of skills / roles and their triggers |

Relevant skills for this project:
- `unslop` for removing AI-looking UI patterns and redesigning screens with intent.
- `humanize-frontend` and `ui-to-code` for new components and layout work.
- `refactor-react` and `modernize-legacy` for refactors and architecture changes.
- `seo-optimizer`, `performance-audit` and `security-audit` for gates.
- `generate-docs` for README and documentation updates.

---

## 2. Non-negotiable rules - DO NOT BREAK THEM

1.  **Test-first when behavior is testable.** A failing test precedes the
    implementation. This repository currently has no automated test runner, so
    validate behavior with `npm run lint`, `npm run build` and manual checks.
2.  **Evidence over claims.** Do not report a change as working without running
    the relevant checks.
3.  **No silent refactors.** Only modify what was requested. No unrequested
    reformatting or "improvements".
4.  **No hallucination.** Never invent libraries, APIs, endpoints or versions.
    Verify when unsure.
5.  **Secrets never.** No keys, tokens, credentials or sensitive data in
    commits, logs or debug output.
6.  **Semantic commits + selective staging.** One concern per commit. See
    `.agents/rules/commit-conventions/RULE.md`.
7.  **Push, tag and release ONLY with explicit human authorization.** None of
    them automatic.
8.  **Artifact structure is 1 folder = 1 artifact:**
    ```
    Skills  →  .agents/skills/<name>/SKILL.md
    Rules   →  .agents/rules/<name>/RULE.md
    ```

---

## 3. Quick recipe for working here

| Situation | What to do |
|---|---|
| First time in the repo | Read section 1 in order, then `.agents/rules/README.md` |
| Changing UI | Apply `unslop` direction and passes; keep `humanize-frontend` constraints |
| Changing components | Apply `refactor-react`; keep logic in hooks, rendering in components |
| New text | Add matching keys to both `src/i18n/pt.json` and `src/i18n/en.json`; remove unused keys |
| Verifying | Run `npm run lint` and `npm run build`; test keyboard, settings, focus mode and mobile layout |
| Closing work | Stage only related files; commit with conventional message; push/tag only with human OK |
| New skill / rule | 1 folder per artifact + fixed name. Create `assets/` only with real content |

---

*Conflict between instructions? Always apply in this order:*
blocking `RULE`s → official backlog → this `AGENTS.md`.

<!-- generated-by: ai-guardrails -->
