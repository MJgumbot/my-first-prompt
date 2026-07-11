/* My First Prompt — app.js
 * A 4-step guided prompt builder. Fully client-side, zero dependencies.
 * State: { step, answers } persisted to localStorage["firstPrompt.state"].
 */
(function () {
  "use strict";

  var STORAGE_KEY = "firstPrompt.state";
  var TOTAL_STEPS = 4;

  var state = {
    step: 1,
    answers: {
      idea: "",
      audience: "",
      features: "",
      look: "",
      keepOut: ""
    }
  };

  // ---------- DOM refs ----------
  var steps = [
    document.getElementById("step1"),
    document.getElementById("step2"),
    document.getElementById("step3"),
    document.getElementById("step4")
  ];
  var backBtn = document.getElementById("backBtn");
  var nextBtn = document.getElementById("nextBtn");
  var progressLabel = document.getElementById("progressLabel");
  var progressDots = document.getElementById("progressDots");
  var form = document.getElementById("answersForm");
  var promptBox = document.getElementById("promptBox");
  var copyBtn = document.getElementById("copyBtn");
  var copyConfirm = document.getElementById("copyConfirm");
  var startOverBtn = document.getElementById("startOverBtn");

  // ---------- Persistence ----------
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // localStorage may be unavailable (private mode); fail silently.
    }
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed.step === "number") {
        state.step = parsed.step;
      }
      if (parsed && parsed.answers && typeof parsed.answers === "object") {
        Object.keys(state.answers).forEach(function (k) {
          if (parsed.answers.hasOwnProperty(k)) {
            state.answers[k] = parsed.answers[k];
          }
        });
      }
    } catch (e) {
      // Corrupt storage; start fresh.
    }
  }

  // ---------- Navigation ----------
  function showStep(n) {
    state.step = n;
    saveState();

    steps.forEach(function (el) {
      var isCurrent = Number(el.dataset.step) === n;
      el.classList.toggle("step--hidden", !isCurrent);
    });

    // Rebuild the prompt whenever Step 3 becomes visible so it reflects any edits.
    if (n === 3) {
      renderPrompt();
    }

    updateNav();
    updateProgress();

    // Scroll the step into view for a clean feel on small screens.
    var current = steps[n - 1];
    if (current && current.scrollIntoView) {
      current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updateNav() {
    var onFirst = state.step === 1;
    var onLast = state.step === TOTAL_STEPS;
    backBtn.hidden = onFirst;
    // "See my prompt" belongs on Step 2 (clicking reveals the prompt on Step 3).
    // Step 3's forward button leads to the walkthrough, so it gets a Step-4 label.
    var label = "Next";
    if (state.step === 2) {
      label = "See my prompt";
    } else if (state.step === 3) {
      label = "Show me what to do next";
    }
    nextBtn.textContent = onLast ? "Next" : label;
    nextBtn.hidden = onLast;
  }

  function updateProgress() {
    progressLabel.textContent = "Step " + state.step + " of " + TOTAL_STEPS;
    var dots = progressDots.querySelectorAll(".dot");
    dots.forEach(function (dot, i) {
      var idx = i + 1;
      dot.classList.toggle("dot--active", idx === state.step);
      dot.classList.toggle("dot--done", idx < state.step);
    });
  }

  function goNext() {
    if (state.step < TOTAL_STEPS) {
      showStep(state.step + 1);
    }
  }

  function goBack() {
    if (state.step > 1) {
      showStep(state.step - 1);
    }
  }

  // ---------- Step 2: form binding ----------
  function bindForm() {
    // Text inputs/textareas
    form.querySelectorAll("[data-answer]").forEach(function (el) {
      var key = el.name;
      // Restore value
      el.value = state.answers[key] || "";
      // Persist on input
      el.addEventListener("input", function () {
        state.answers[key] = el.value;
        saveState();
      });
    });

    // Look/feel choices
    var choices = document.querySelectorAll(".choice");
    // Restore the selected choice from saved state.
    syncChoiceActive(state.answers.look);
    // Wire each pill: click selects; arrow keys move within the radiogroup.
    choices.forEach(function (btn, i) {
      var lookValue = btn.dataset.look;
      btn.addEventListener("click", function () {
        selectChoice(btn);
        btn.focus();
      });
      btn.addEventListener("keydown", function (e) {
        var n = choices.length;
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          next = choices[(i + 1) % n];
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          next = choices[(i - 1 + n) % n];
        } else if (e.key === "Home") {
          next = choices[0];
        } else if (e.key === "End") {
          next = choices[n - 1];
        }
        if (next) {
          e.preventDefault();
          selectChoice(next);
          next.focus();
        }
      });
    });

    function selectChoice(btn) {
      var lookValue = btn.dataset.look;
      state.answers.look = lookValue;
      choices.forEach(function (c) {
        c.setAttribute("aria-checked", String(c === btn));
      });
      // Roving tabindex: only the active pill remains tabbable.
      choices.forEach(function (c) {
        c.tabIndex = (c === btn) ? 0 : -1;
      });
      saveState();
    }
  }

  function syncChoiceActive(lookValue) {
    document.querySelectorAll(".choice").forEach(function (c) {
      var isActive = c.dataset.look === lookValue;
      c.setAttribute("aria-checked", String(isActive));
      // Roving tabindex: the selected pill (or the first, if none selected) is tabbable.
      c.tabIndex = isActive ? 0 : -1;
    });
    // If nothing is selected yet, keep the first pill tabbable as the radiogroup entry point.
    if (!lookValue) {
      var first = document.querySelector(".choice");
      if (first) first.tabIndex = 0;
    }
  }

  function restoreFormVisuals() {
    // Re-apply text values (already set in bindForm, but safe to re-apply)
    form.querySelectorAll("[data-answer]").forEach(function (el) {
      el.value = state.answers[el.name] || "";
    });
    syncChoiceActive(state.answers.look);
  }

  // ---------- Step 3: prompt generation ----------
  function buildPrompt() {
    var a = state.answers;
    var parts = [];

    var idea = trim(a.idea);
    var audience = trim(a.audience);
    var features = trim(a.features);
    var look = trim(a.look);
    var keepOut = trim(a.keepOut);

    parts.push("Please build me a simple web app. Here's what I have in mind:");

    if (idea) {
      parts.push("What it is: " + idea + ".");
    } else {
      // Graceful: if no idea at all, the prompt still reads fine.
      parts.push("What it is: a small app that helps me with a simple task.");
    }

    if (audience) {
      parts.push("Who it's for: " + audience + ".");
    }

    if (features) {
      // Normalize: turn newlines/bullets into a clean list.
      var featureLines = features
        .split(/\n|;|•|\u2022/)
        .map(function (s) { return trim(s); })
        .filter(function (s) { return s.length > 0; });

      if (featureLines.length > 0) {
        parts.push("What it must do: " + featureLines.join(", ") + ".");
      }
    }

    if (look) {
      parts.push("How it should look: " + look + ".");
    }

    if (keepOut) {
      parts.push("Keep it simple: " + keepOut + ".");
    } else {
      parts.push("Keep it simple: no accounts, no backend, just a single working page.");
    }

    parts.push("Please make it a single self-contained HTML file I can open in my browser.");

    return parts.join("\n\n");
  }

  function trim(s) {
    return (s || "").replace(/^\s+|\s+$/g, "");
  }

  function renderPrompt() {
    promptBox.textContent = buildPrompt();
  }

  // ---------- Copy ----------
  function copyPrompt() {
    var text = buildPrompt();
    var done = function () {
      copyConfirm.hidden = false;
      copyBtn.textContent = "Copied!";
      setTimeout(function () {
        copyConfirm.hidden = true;
        copyBtn.textContent = "Copy my prompt";
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    // Select-the-text fallback using a temporary textarea.
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.setAttribute("readonly", "");
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    if (ok) {
      done();
    } else {
      // Last resort: select the visible prompt box so the user can copy manually.
      if (promptBox.select) {
        promptBox.select();
      } else {
        var range = document.createRange();
        range.selectNodeContents(promptBox);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      copyConfirm.hidden = false;
      copyConfirm.textContent = "Press Cmd+C (or Ctrl+C) to copy";
      copyBtn.textContent = "Selected — copy now";
      setTimeout(function () {
        copyConfirm.hidden = true;
        copyConfirm.textContent = "Copied!";
        copyBtn.textContent = "Copy my prompt";
      }, 4000);
    }
  }

  // ---------- Start over ----------
  function startOver() {
    var confirmed = window.confirm(
      "This will clear your answers and take you back to the start. Continue?"
    );
    if (!confirmed) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    state.step = 1;
    state.answers = { idea: "", audience: "", features: "", look: "", keepOut: "" };
    // Reset form visuals
    form.querySelectorAll("[data-answer]").forEach(function (el) {
      el.value = "";
    });
    syncChoiceActive("");
    showStep(1);
  }

  // ---------- Wire up ----------
  function init() {
    loadState();
    bindForm();
    restoreFormVisuals();

    nextBtn.addEventListener("click", goNext);
    backBtn.addEventListener("click", goBack);
    copyBtn.addEventListener("click", copyPrompt);
    startOverBtn.addEventListener("click", startOver);

    // Keyboard nav: left/right arrows move between wizard steps.
    document.addEventListener("keydown", function (e) {
      // Don't hijack typing in form fields.
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;
      // Don't hijack arrows when focus is on a look/feel pill — the radiogroup
      // owns arrow keys there to move between choices.
      if (e.target && e.target.classList && e.target.classList.contains("choice")) return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goBack();
    });

    showStep(state.step);
    renderPrompt();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
