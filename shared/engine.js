// Shared scoring engine. Works with any season that defines SEASON (see seasons/*/season.js).
// The first half is pure logic, so scripts/test.mjs can run it without a browser.
// The second half builds the page and only runs where a document exists.

// state maps a box id to the pressed score. A box with no entry is blank.
const Scorer = {
  total(season, state) {
    return season.boxes.reduce((sum, b) => sum + (state[b.id] || 0), 0);
  },
  maxTotal(season) {
    return season.boxes.reduce((sum, b) => sum + Math.max(...b.values), 0);
  },
  blankCount(season, state) {
    return season.boxes.filter((b) => state[b.id] === undefined).length;
  },
  press(season, state, id, value) {
    const box = season.boxes.find((b) => b.id === id);
    if (!box || !box.values.includes(value)) return state;
    // Pressing the selected score again clears it, so the box is blank again.
    if (state[id] === value) {
      const next = { ...state };
      delete next[id];
      return next;
    }
    return { ...state, [id]: value };
  },
  reset() {
    return {};
  }
};

if (typeof document !== "undefined") {
  (function () {
    let state = Scorer.reset();
    const boxesEl = document.getElementById("boxes");
    const totalEl = document.getElementById("total");
    const statusEl = document.getElementById("status");
    document.getElementById("max").textContent = "/ " + Scorer.maxTotal(SEASON);

    function el(tag, className, text) {
      const e = document.createElement(tag);
      if (className) e.className = className;
      if (text !== undefined) e.textContent = text;
      return e;
    }

    const cards = SEASON.boxes.map((box) => {
      const card = el("section", "box");
      const left = el("div");
      const title = el("div", "title");
      if (box.tag) title.appendChild(el("span", "tag", box.tag));
      if (box.emoji) title.appendChild(el("span", "emoji", box.emoji));
      title.appendChild(el("span", "", box.name));
      title.appendChild(el("span", "dot", "●"));
      left.appendChild(title);
      if (box.note) left.appendChild(el("div", "note", box.note));
      const vals = el("div", "vals");
      const buttons = box.values.map((v) => {
        const b = el("button", "", String(v));
        b.type = "button";
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => {
          state = Scorer.press(SEASON, state, box.id, v);
          render();
        });
        vals.appendChild(b);
        return { v, b };
      });
      card.appendChild(left);
      card.appendChild(vals);
      boxesEl.appendChild(card);
      return { box, card, buttons };
    });

    function render() {
      totalEl.textContent = Scorer.total(SEASON, state);
      const blanks = Scorer.blankCount(SEASON, state);
      statusEl.className = blanks ? "" : "ok";
      statusEl.textContent = blanks
        ? "⚠ " + blanks + " score box" + (blanks === 1 ? "" : "es") + " still blank. Check the orange boxes."
        : "All score boxes entered.";
      cards.forEach(({ box, card, buttons }) => {
        const answered = state[box.id] !== undefined;
        card.classList.toggle("blank", !answered);
        card.classList.toggle("done", answered);
        buttons.forEach(({ v, b }) => b.setAttribute("aria-pressed", String(answered && state[box.id] === v)));
      });
    }

    document.getElementById("reset").addEventListener("click", () => {
      state = Scorer.reset();
      render();
    });
    render();
  })();
}
