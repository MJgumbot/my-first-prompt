# HANDOFF.md — Builder's Log
<!-- OWNER: Cursor. Overwrite this file at the end of every build cycle. -->

## Cycle
**Date:** 2026-07-11
**Tasks attempted:** T-004, T-005

## What I Built

Both "Up Next" tasks were small, well-scoped polish items spun out of Cycle 1's REVIEW.md. I implemented them together since they share `app.js` and the `index.html` change for T-005 is one line.

### T-004 — Fix forward-button label on Step 3
- **Root cause confirmed:** `updateNav()` used `state.step === TOTAL_STEPS - 1` (i.e. Step 3) to decide the "See my prompt" label — one step late, exactly as REVIEW.md suspected.
- **Fix:** Replaced the ternary with an explicit step→label mapping. Step 2 → "See my prompt" (clicking reveals the prompt on Step 3). Step 3 → "Show me what to do next" (clicking advances to the Step 4 walkthrough). Step 1 → "Next"; Step 4's Next stays hidden.
- Touches: `app.js` only (`updateNav()`).

### T-005 — Keyboard and screen-reader polish
- **(1) Arrow keys on the look/feel radiogroup.**
  - The document-level `ArrowLeft`/`ArrowRight` wizard handler now bails out when the focused element is a `.choice` pill, so arrows no longer change wizard steps while a pill is focused.
  - Added a per-pill `keydown` handler implementing standard WAI-ARIA radiogroup movement: `ArrowRight`/`ArrowDown` move forward (wrapping), `ArrowLeft`/`ArrowUp` move backward (wrapping), `Home`→first, `End`→last. Each move selects the target pill, calls `e.preventDefault()`, and moves focus to it.
  - Implemented **roving tabindex**: only the selected pill (or the first pill, if nothing is selected) has `tabIndex=0`; the rest have `tabIndex=-1`. This is set both on initial restore (`syncChoiceActive`) and on every selection (`selectChoice`). After "Start over" resets state, `syncChoiceActive("")` correctly makes the first pill the tabbable entry point again.
  - Refactored the click handler to use the shared `selectChoice()` helper and to refocus the clicked pill (so the roving tabindex update keeps focus on the active control).
- **(2) Progress indicator accessibility.**
  - Removed `aria-hidden="true"` from the `.progress` container.
  - Made `#progressLabel` a polite live region (`aria-live="polite"` + `aria-atomic="true"`) so "Step N of 4" is announced to screen readers whenever `updateProgress()` changes it on navigation.
  - Moved `aria-hidden="true"` to the decorative `.progress__dots` container so the dots are still hidden from AT (they're purely visual; the label carries the meaning).
- Touches: `app.js` (form binding, `syncChoiceActive`, document keydown), `index.html` (progress block markup).

## Files Changed
- `app.js` — `updateNav()` relabeling (T-004); look/feel radiogroup arrow-key movement + roving tabindex, document-level arrow suppression on `.choice` (T-005); `syncChoiceActive` now manages `tabIndex`; `selectChoice` helper added.
- `index.html` — progress block: `aria-hidden` removed from `.progress`, `aria-live`/`aria-atomic` added to `#progressLabel`, `aria-hidden="true"` added to `.progress__dots`.

## How to Run / Test It

Open `index.html` directly from the file system (no server required):

1. **T-004 — button labels:**
   - Step 1: forward button says "Next" → click → Step 2.
   - Step 2: forward button says "See my prompt" → click → Step 3 (prompt appears).
   - Step 3: forward button says "Show me what to do next" → click → Step 4 (walkthrough).
   - Step 4: forward button is hidden.
   - Back navigation works from Steps 4/3/2; Back hidden on Step 1.
2. **T-005 — keyboard on pills:**
   - Tab to the "How should it feel?" choices. Only one pill should be in the tab order (roving tabindex); Tab moves past the group to the next field.
   - With a pill focused, press ArrowRight/ArrowLeft/ArrowUp/ArrowDown — focus should move between pills (wrapping at the edges) and select each one. Home → first pill, End → last pill.
   - While a pill is focused, the wizard step must NOT change (no jumping to Step 3/1).
   - Click elsewhere on the page (not a pill) and press ArrowLeft/ArrowRight — wizard steps should still change. Type in a text field and press arrows — wizard must NOT change (typing isn't hijacked).
3. **T-005 — screen-reader progress:**
   - In Chrome/Safari DevTools, open the Accessibility tree (Elements → Accessibility tab) and inspect the `.progress` region. `#progressLabel` should appear as a live region node; navigating steps should update its name ("Step 2 of 4", etc.) and trigger a polite announcement. The dots container should be marked hidden/ignored.
   - With VoiceOver/NVDA running and the page focused, arrow through steps — "Step N of 4" should be spoken on each navigation.
4. Open DevTools console → run a full journey (Step 1 → fill Step 2, exercising arrow keys on the pills → Step 3 → copy → Step 4 → Start over) → confirm zero console errors.

Static checks I ran:
- `node --check app.js` → **PASS** (no syntax errors).

## Known Gaps
- **Roving tabindex runtime not verified in a real browser.** The `tabIndex` assignments are standard DOM and `node --check` confirms syntax, but I did not open the page in Chrome/Safari to confirm the tab order visually. Codex should Tab through the choices and confirm only one pill is tabbable at a time.
- **Screen-reader announcement not audibly verified.** The live-region markup is correct per ARIA specs, but I did not run VoiceOver/NVDA to hear the announcement. Codex should verify via the accessibility tree in DevTools at minimum, and ideally with a screen reader.
- **No automated tests added.** Per the locked stack (no npm/build step, zero dependencies) I did not add a test runner. The behavior is verifiable via the manual steps above; Codex may extend its existing DOM-harness approach to assert the new label mapping and the pill keydown behavior if it chooses.
- **`style.css` untouched.** T-004 and T-005 required no CSS changes; the existing `.choice:focus-visible` outline already covers the newly-focusable-during-arrow-movement pills. No extra styling was needed or added.

## Questions for the Boss
- None. Both tasks were unambiguous and consistent with PLAN.md. The only judgment call was implementing standard radiogroup arrow keys (Left/Right/Up/Down + Home/End with wrapping) rather than just Left/Right — this matches the WAI-ARIA radiogroup pattern and the AC's "standard arrow-key movement" wording. Easy to dial back to Left/Right only if you'd prefer the minimal interpretation.
