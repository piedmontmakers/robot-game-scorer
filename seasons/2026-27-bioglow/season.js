// BIOGLOW 2026-27 score boxes, in the same order as the classpack scoresheet.
// Source: fll-challenge-bioglow-classpack-scoresheet.pdf (September 2 revision).
//
// Each box is one score box on the paper sheet. The referee writes the points for
// that box, and the scorekeeper presses the same number here. `values` are the
// scores a referee can legally write in that box. `note` is the red point note
// printed on the sheet, shown so the row can be checked against the paper.
const SEASON = {
  name: "BIOGLOW",
  year: "2026-27",
  title: "Robot Game Scorer",
  outputFile: "fll-bioglow-scorer.html",
  banner: "art/bioglow-banner.jpg",
  bannerAlt: "FIRST LEGO League BIOGLOW",
  footer: "Unofficial scoring calculator. FIRST® LEGO® League and BIOGLOW™ are trademarks of FIRST and the LEGO Group.",
  boxes: [
    { id: "equipment", emoji: "🧰", name: "Equipment Inspection", note: "20", values: [0, 20] },
    { id: "tokens", emoji: "🎯", name: "Precision Tokens", note: "tokens left 0: 0 · 1: 10 · 2: 15 · 3: 25 · 4: 35 · 5: 50 · 6: 50", values: [0, 10, 15, 25, 35, 50] },
    { id: "m01", tag: "Mission 01", emoji: "🚁", name: "Drone Survey", note: "20 + 10 added", values: [0, 20, 30] },
    { id: "m02", tag: "Mission 02", emoji: "🌱", name: "Exploding Seeds", note: "10 each", values: [0, 10, 20, 30] },
    { id: "m03", tag: "Mission 03", emoji: "🪨", name: "Flip the Rock", note: "20 + 10 added", values: [0, 20, 30] },
    { id: "m04", tag: "Mission 04", emoji: "🍃", name: "Lucky Leaves", note: "10 + 20 added", values: [0, 10, 30] },
    { id: "m05", tag: "Mission 05", emoji: "🪴", name: "Reaching Roots", note: "10 or 20", values: [0, 10, 20] },
    { id: "m06", tag: "Mission 06", emoji: "🐜", name: "Leafcutter Frenzy", note: "10 each fragment", values: [0, 10, 20, 30, 40] },
    { id: "m07", tag: "Mission 07", emoji: "🍄", name: "Humongous Fungus", note: "20 + 10 added (two possible)", values: [0, 20, 30, 40] },
    { id: "m08", tag: "Mission 08", emoji: "🌿", name: "Tangled", note: "30", values: [0, 30] },
    { id: "m09", tag: "Mission 09", emoji: "🔬", name: "Research Platform", note: "10 + 10 + 10", values: [0, 10, 20, 30] },
    { id: "m10", tag: "Mission 10", emoji: "🐌", name: "Fragile Microhabitats", note: "10 + 10", values: [0, 10, 20] },
    { id: "m11", tag: "Mission 11", emoji: "🪟", name: "Window to the Past", note: "20", values: [0, 20] },
    { id: "m12", tag: "Mission 12", emoji: "🌳", name: "Forest Elder", note: "20 + 10", values: [0, 10, 20, 30] },
    { id: "m13", tag: "Mission 13", emoji: "🦌", name: "Keystone Species", note: "30", values: [0, 30] },
    { id: "m14", tag: "Mission 14", emoji: "🌰", name: "Seeds of Renewal", note: "5 each + 5 added each", values: [0, 5, 10, 15, 20, 25, 30, 35, 40] },
    { id: "m15", tag: "Mission 15", emoji: "🏡", name: "Biocentric Architecture", note: "10 + 10 + 10 + 10 added", values: [0, 10, 20, 30, 40] }
  ]
};
