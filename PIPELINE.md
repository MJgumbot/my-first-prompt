# How This App Was Built: One Beginner, Three AIs

This app wasn't written by a developer. It was built by a beginner (MJ) acting as the **boss** of a small team of AI agents, coordinated entirely through the markdown files in this repository. No APIs, no automation platform — just files that each AI reads and writes in turn.

## The Team

| Stage | Agent | Role | Reads | Writes |
|-------|-------|------|-------|--------|
| 1 | Claude | Planner | The boss's idea | `PLAN.md`, `TASKS.md` |
| 2 | Cursor | Builder | The plan + `AGENTS.md` rules | The code + `HANDOFF.md` |
| 3 | Codex | Reviewer/Tester | Code + plan + builder's log | `REVIEW.md` |
| 4 | Claude | Sign-off | The review | Verdict + updated task board |

The human's job is to carry one short prompt to each tool and make the judgment calls. The files carry all the context, so no agent ever needs the story re-explained.

## The Rules That Made It Work

- **One writer per file.** Claude owns the plan and task board, Cursor owns the builder's log, Codex owns the review. Nobody edits anyone else's file.
- **Small batches.** A few tasks per cycle, each with written acceptance criteria the reviewer can verify.
- **Extras must be declared.** The builder may add small helpful touches beyond the tasks, but every one must be logged in `HANDOFF.md` — an undeclared extra is treated as a bug.
- **Disagreements go up.** The reviewer flags concerns; the boss decides. Agents never argue with each other.

## What Actually Happened (this very app)

You can read the real artifacts in this repo — none of it has been cleaned up for show:

- [`PLAN.md`](PLAN.md) — Claude's plan: goals, locked tech stack, architecture, acceptance criteria.
- [`TASKS.md`](TASKS.md) — the task board, including the sign-off notes from both build cycles.
- [`HANDOFF.md`](HANDOFF.md) — Cursor's log of the final build cycle, including the extras it declared.
- [`REVIEW.md`](REVIEW.md) — Codex's review: it passed all tasks but caught two real bugs (a mislabeled button and a keyboard-navigation conflict) which became the second cycle's fix tasks. It also honestly reported what its environment *couldn't* test, and that gap was covered by the human in a real browser.
- [`AGENTS.md`](AGENTS.md) — the rules file both Cursor and Codex read automatically.
- [`KICKOFF_PROMPTS.md`](KICKOFF_PROMPTS.md) — the four copy-paste prompts, one per stage. This is everything the human types.

Two cycles, two caught-and-fixed bugs, one shipped app — built by someone who a short time ago didn't know where his files were saved. That's the point of this repo: if this workflow is learnable by one beginner, it's learnable by you.
