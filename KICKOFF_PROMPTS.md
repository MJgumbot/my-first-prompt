# KICKOFF_PROMPTS.md — Copy-Paste Prompts for Each Stage

These are the only prompts you need. Everything else lives in the files.

---

## Stage 1 — Claude (Cowork): Planning
> Boss stage. Read README.md, PLAN.md and TASKS.md in this folder. I want to build: **[describe your app idea]**. Interview me briefly if anything's unclear, then fill in PLAN.md and break the work into small tasks in TASKS.md, each with acceptance criteria. Put the first 1–3 tasks in "Up Next".

---

## Stage 2 — Cursor: Building
> You are the Builder in a multi-agent pipeline. Read AGENTS.md for your role and rules, then PLAN.md and TASKS.md. Implement the tasks in "Up Next" (max 3). When finished, fill out HANDOFF.md per its template. Do not edit PLAN.md, TASKS.md, or REVIEW.md.

---

## Stage 3 — Codex: Review & Test
> You are the Reviewer in a multi-agent pipeline. Read AGENTS.md for your role and rules, then PLAN.md, HANDOFF.md, and TASKS.md. Review the tasks listed under "Tasks attempted" in HANDOFF.md. Verify each task against its acceptance criteria — run the code and tests using the commands in HANDOFF.md. Fill out REVIEW.md per its template. Do not rewrite application code.

---

## Stage 4 — Claude (Cowork): Sign-off
> Boss stage. Read HANDOFF.md and REVIEW.md and judge them against PLAN.md. For each task: ship it (move to "Done") or write a fix task (back to "Up Next" with what went wrong and clear AC). Answer any "Questions for the Boss". Update TASKS.md, then tell me the state of the project in plain language.

---

## Tips
- Between Stage 4 and the next Stage 2, you don't need to re-explain anything — the updated TASKS.md carries it.
- If Cursor or Codex drifts from its role, reply with just: "Re-read AGENTS.md and stay in role."
- Claude moves tasks between TASKS.md sections at sign-off (Stage 4); Codex knows what to review from HANDOFF.md, so nothing needs updating between Stages 2 and 3.
