# TASKS.md — Task Board
<!-- OWNER: Claude (boss). Cursor picks up tasks from "Up Next" but only Claude moves/edits them. -->

## Up Next
<!-- Cursor: implement these top-to-bottom, max 3 per cycle. Each task has acceptance criteria (AC). -->

(empty — v1 complete and shipped 2026-07-11. v2 candidates: ChatGPT/Gemini tabs, shareable prompt link, example-apps gallery.)

## In Review
<!-- Moved here by Claude once Cursor logs them in HANDOFF.md. Codex reviews these. -->

## Done
<!-- Moved here by Claude only after Codex's review passes and Claude signs off. -->
<!-- Cycle 2 (T-004/T-005) signed off by Claude 2026-07-11 via direct code review + MJ's real-browser verification; Codex pass waived for this two-fix polish cycle (proportionality call — the fixes' AC were exactly what MJ tested interactively). -->
<!-- Cycle 1 signed off by Claude 2026-07-11 with minors spun into T-004/T-005. Codex verdict: PASS on all three via source inspection + DOM harness (real-browser check blocked in its environment — MJ performed the human smoke test). "Start over" storage-key recreation ruled not-a-bug (fresh empty state is correct). Arrow-key nav extra accepted, scoped tighter in T-005. -->

### T-004: Fix forward-button label on Step 3
- **What:** The forward button reads "See my prompt" on Step 3, where the prompt is already visible; clicking it goes to Step 4. Per REVIEW.md, the label condition in `updateNav()` fires one step late. Correct it so "See my prompt" appears on Step 2's forward button, and Step 3's forward button gets a Step-4-appropriate label (e.g. "Show me what to do next").
- **Files likely touched:** `app.js`
- **AC:** Step 2's forward button says "See my prompt"; Step 3's says the new label; clicking each does what its label says; no console errors.

### T-005: Keyboard and screen-reader polish
- **What:** Two items from REVIEW.md: (1) Suppress the document-level ArrowLeft/ArrowRight wizard navigation while focus is on the look/feel choice pills, and implement standard arrow-key movement between the pills within the radiogroup instead. (2) Make the progress indicator available to screen readers: remove `aria-hidden` from (or add a visually-hidden live announcement of) the "Step N of 4" state so the current step is announced on navigation.
- **Files likely touched:** `app.js`, `index.html`
- **AC:** With a look/feel pill focused, left/right arrows move between pills and do NOT change wizard steps; elsewhere, arrow nav still works and still ignores text fields. Progress state is exposed to assistive tech (verifiable via the accessibility tree in DevTools). No console errors.

### T-001: Wizard shell, styling, and Step 1 comparison
- **What:** Create `index.html`, `style.css`, and the wizard skeleton in `app.js`: 4 step containers (only one visible), Back/Next buttons, progress indicator (e.g. "Step 1 of 4" plus dots). Build Step 1 fully: side-by-side vague-vs-structured prompt comparison using the hard-coded fitness-app example from PLAN.md, with 3–5 short plain-language annotations per side explaining why the structured one wins. Warm, friendly, modern look — light theme, rounded cards, generous spacing; must not feel like a developer tool.
- **Files likely touched:** `index.html`, `style.css`, `app.js`
- **AC:** Opens from file system showing Step 1; Next/Back navigate between (placeholder) steps; progress indicator updates; Back is hidden/disabled on Step 1; comparison and annotations render; no console errors.

### T-002: Step 2 form and Step 3 prompt generator with copy
- **What:** Build the Step 2 form (5 questions per PLAN.md Architecture, each with a friendly label and placeholder example; look/feel as 4–5 clickable choices). Build Step 3: assemble answers into a natural-English structured prompt in a large readable box; omit empty optional fields gracefully. "Copy my prompt" button with `navigator.clipboard`, select-text fallback, and visible "Copied!" confirmation. Persist all answers and current step to localStorage key `firstPrompt.state` on every change; restore on load.
- **Files likely touched:** `app.js`, `index.html`, `style.css`
- **AC:** Filling Step 2 then visiting Step 3 shows a coherent prompt containing every answer; leaving optional fields blank produces no awkward gaps; copy works with confirmation (fallback verified by disabling clipboard API); reload mid-journey restores step and answers; no console errors.

### T-003: Step 4 walkthrough and final polish
- **What:** Build Step 4 per PLAN.md: numbered claude.ai walkthrough (open claude.ai → sign in → paste → enter → watch the artifact appear), a "what to expect" note, a "what to say next" tip about asking for changes, the reassurance box ("nothing you type can break anything"), and the celebration ending. Add a "Start over" link that clears localStorage and returns to Step 1 (with a confirm). Final pass: consistent spacing/typography across all steps, sensible tab order, page title and favicon-less title text.
- **Files likely touched:** `index.html`, `app.js`, `style.css`
- **AC:** Step 4 contains all elements listed in PLAN.md Architecture; "Start over" clears state after confirmation and shows Step 1 fresh; full journey (Step 1 → copy → Step 4) produces no console errors; text is free of coding jargon.

## Blocked / Needs MJ
<!-- Tasks waiting on a human decision. See PLAN.md Open Questions. -->
