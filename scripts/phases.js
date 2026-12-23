/*
 * COMEBACK phases: the 7-phase clinical continuum every catalog exercise is tagged with.
 * exercises.json "phase" is the earliest phase the exercise usually fits (1-7).
 * The clinician still decides what each patient is ready for.
 *
 * Works in the browser (window.PWPhases) and in Node (module.exports).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PWPhases = api;
})(typeof window !== "undefined" ? window : this, function () {
  // Colors are dark enough for white text (WCAG AA) and avoid the red and amber used for safety tags.
  // The number is always shown, so color is never the only cue.
  var PHASES = [
    { n: 1, letter: "C", name: "Calm and protect", short: "Calm & protect", clinical: "Max protection", timeline: "0-3 weeks (up to 6)", color: "#0F766E", tint: "#E7F4F2" },
    { n: 2, letter: "O", name: "Open up loading", short: "Open up loading", clinical: "Protection and early loading", timeline: "2-8 weeks", color: "#15803D", tint: "#E9F6EC" },
    { n: 3, letter: "M", name: "Move well", short: "Move well", clinical: "Functional restoration", timeline: "4-14 weeks", color: "#1D4ED8", tint: "#EAF0FD" },
    { n: 4, letter: "E", name: "Expand the load", short: "Expand the load", clinical: "Progressive overload", timeline: "8-20 weeks", color: "#6D28D9", tint: "#F1EBFC" },
    { n: 5, letter: "B", name: "Bound", short: "Bound", clinical: "Intro to impact and power", timeline: "10-24 weeks", color: "#A21CAF", tint: "#F9E9FB" },
    { n: 6, letter: "A", name: "Agility and deceleration", short: "Agility", clinical: "Deceleration and agility", timeline: "4-8 months", color: "#9A3412", tint: "#FBEDE6" },
    { n: 7, letter: "C", name: "Compete", short: "Compete", clinical: "Return to sport or performance", timeline: "5-12+ months", color: "#1E293B", tint: "#E9ECF1" }
  ];

  // K, "Keep it up": life after discharge. Shown to patients as the last COMEBACK letter.
  // Not an exercise phase: catalog phases, filters, and Round Out stay 1-7.
  var KEEP = { n: 8, letter: "K", name: "Keep it up", short: "Keep it up", clinical: "Discharge and maintenance", timeline: "After therapy", color: "#A16207", tint: "#FBF3DB" };

  function get(n) {
    var k = Math.round(Number(n));
    return PHASES[k - 1] || null;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function title(n) {
    var p = get(n);
    return p ? "Phase " + p.n + ": " + p.name + " (" + p.clinical + ", typically " + p.timeline + ")" : "";
  }

  // Inline badge: a colored number plus the short name. opts.compact shows the number only.
  function badge(n, opts) {
    var p = get(n);
    if (!p) return "";
    var o = opts || {};
    var style = "--ph:" + p.color + ";--ph-tint:" + p.tint;
    return '<span class="pw-phase' + (o.compact ? " pw-phase-compact" : "") + '" style="' + style + '" title="' + esc(title(n)) + '">' +
      '<span class="pw-phase-num" aria-hidden="true">' + p.n + "</span>" +
      '<span class="' + (o.compact ? "sr-only" : "pw-phase-name") + '">' + (o.compact ? esc("Phase " + p.n + ", " + p.name) : esc(p.short)) + "</span>" +
      "</span>";
  }

  return { PHASES: PHASES, KEEP: KEEP, get: get, title: title, badge: badge };
});
