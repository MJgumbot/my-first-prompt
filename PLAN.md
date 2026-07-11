# PLAN.md — Project Plan
<!-- OWNER: Claude (boss). Cursor and Codex read this but never edit it. -->

## Project
**Name:** My First Prompt
**One-line pitch:** A gentle, single-page web app that takes a total beginner from "I have an idea" to "I just watched AI build my first app" — by showing them the difference between a vague prompt and a structured one, building the structured prompt from their own answers, and walking them through pasting it into claude.ai.

## Goals
- A beginner with zero coding knowledge can complete the whole journey in under 15 minutes without feeling stupid or scared.
- They *see* why a structured prompt beats a vague one (side-by-side, with plain-language annotations).
- They leave with a real structured prompt built from THEIR app idea, copied to their clipboard.
- A step-by-step walkthrough gets them to paste it into claude.ai and experience their app appearing — the "first win."
- Tone throughout: warm, encouraging, zero jargon. Reading level: a smart 12-year-old.

## Non-Goals
- No AI/API calls — the app is a guided template builder, fully client-side.
- No accounts, backend, or database.
- No coverage of tools other than claude.ai in v1 (ChatGPT/Gemini tabs are a v2 candidate).
- No teaching of actual code — this teaches prompting and confidence, not syntax.

## Tech Stack
- Language/Framework: Plain HTML + CSS + vanilla JavaScript. **No frameworks, no build step, no npm.**
- Data/Storage: `localStorage` to remember the beginner's answers so a reload doesn't lose their work.
- Key libraries: None. Zero dependencies.
- Target platform: Desktop browser (Chrome/Safari). Must work opened directly from the file system.

## Architecture
Three files in repo root: `index.html`, `style.css`, `app.js`. The app is a 4-step wizard, one step visible at a time, with Back/Next navigation and a progress indicator:

- **Step 1 — "The Secret":** Static side-by-side comparison. Left: a vague prompt ("make me a fitness app") with annotations on why AI struggles with it. Right: the same idea as a structured prompt (What it is / Who it's for / What it must do / How it should look / Keep it simple) with annotations on why each part helps. One fixed worked example, hard-coded.
- **Step 2 — "Your Turn":** A short form with 5 friendly questions mirroring the structure: app idea (one sentence), who will use it, 2–3 things it must do, look/feel (pick from a few choices), anything to keep out. Each field has a placeholder example. Answers saved to localStorage on input.
- **Step 3 — "Your Prompt":** Assembles their answers into a polished structured prompt shown in a big readable box, with a prominent "Copy my prompt" button (uses `navigator.clipboard`, with a select-the-text fallback and a "Copied!" confirmation).
- **Step 4 — "The Moment":** Numbered walkthrough: open claude.ai, sign in (free account is fine), paste the prompt, press enter, watch the app appear as an artifact; what to expect while it works; what to say next ("ask Claude to change anything you don't like — that's how this works"); and a reassurance box: "Nothing you type can break anything. If it goes weird, start a new chat and paste again." Ends with a celebration message: "You just built your first app."

State: a single `answers` object + current step index in `app.js`, persisted under localStorage key `firstPrompt.state`.

## Acceptance Criteria
- [x] Opening `index.html` from the file system shows Step 1 with the side-by-side comparison and working Next navigation; no console errors.
- [x] All 4 steps navigable forward and back without losing entered answers; progress indicator reflects the current step.
- [x] Step 3's generated prompt correctly incorporates all Step 2 answers, reads as natural English (no awkward blanks if a field is empty — empty optional fields are omitted gracefully).
- [x] "Copy my prompt" puts the full prompt on the clipboard and shows visible confirmation; fallback path works if clipboard API is unavailable.
- [x] Reloading the page mid-journey restores both the current step and all answers.
- [x] Step 4 walkthrough is complete per the Architecture description, including the reassurance box and celebration.
- [x] No console errors across a full journey (all steps, form fill, copy, reload).
<!-- All criteria verified across Codex's Cycle 1 review, Cursor's fix cycle, and MJ's real-browser journey. Signed off by Claude 2026-07-11. -->

## Open Questions
- None for v1. (v2 candidates: ChatGPT/Gemini tabs, a shareable link for the generated prompt, a "gallery" of example first apps.)
