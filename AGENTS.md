# AGENTS.md — Instructions for Cursor and Codex
<!-- Both Cursor and Codex read this file automatically. It defines your role in MJ's pipeline. -->

## The Pipeline
This project runs a relay: **Claude (planner) → Cursor (builder) → Codex (reviewer) → Claude (sign-off)**. The markdown files in the repo root are the communication channel. Respect file ownership strictly.

## File Ownership — DO NOT VIOLATE
- `PLAN.md`, `TASKS.md` — Claude only. Read them; never edit.
- `HANDOFF.md` — Cursor only.
- `REVIEW.md` — Codex only.
- Source code — Cursor writes; Codex may only add/modify tests unless a review fix is trivial (< 5 lines), in which case note it in REVIEW.md.

## If You Are Cursor (Builder)
1. Read `PLAN.md` fully, then take the top task(s) from `TASKS.md` → "Up Next" (max 3).
2. Implement to the task's acceptance criteria. Follow the locked tech stack in PLAN.md — no substitutions.
3. If a task is ambiguous or conflicts with PLAN.md, STOP and log the question in `HANDOFF.md` under "Questions for the Boss" instead of guessing.
4. When done, overwrite `HANDOFF.md` using its template: what you built, files changed, how to run it, known gaps.
5. Do not refactor code unrelated to your tasks.
6. **Small extras are welcome** (MJ's standing permission): you may add little touches beyond the tasks if they clearly help the user, as long as each one is (a) small — roughly a few lines, never a new feature area, (b) easily reversible, (c) never against PLAN.md's Non-Goals, and (d) **declared in HANDOFF.md under "Known Gaps"** with a one-line rationale so the reviewer and boss can judge it. Undeclared extras are treated as bugs.

## If You Are Codex (Reviewer/Tester)
1. Read `PLAN.md`, `HANDOFF.md`, and `TASKS.md`. The tasks to review are the ones listed under "Tasks attempted" in `HANDOFF.md`; their acceptance criteria are in `TASKS.md`.
2. Verify each claimed task against its acceptance criteria: run the code, run/write tests, check edge cases.
3. Overwrite `REVIEW.md` using its template: pass/fail per task, bugs found (with repro steps), risks, test results.
4. You review; you don't redesign. If you disagree with an architectural choice, flag it in REVIEW.md for Claude to decide — don't rewrite it.

## Shared Conventions
- Keep commits/changes scoped to the current cycle's tasks.
- Prefer boring, readable code over clever code.
- Never delete or rename the pipeline files (README, PLAN, TASKS, AGENTS, HANDOFF, REVIEW).
