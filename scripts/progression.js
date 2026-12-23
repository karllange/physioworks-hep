/*
 * Progression: what a patient needs to show before moving to the next COMEBACK phase.
 * Default wording follows the COMEBACK Phase Program pass criteria, rewritten for patients.
 * The lower-extremity list uses the guide's tests; other areas get a general version.
 * The clinician can edit the text for each program; the default is only a starting point.
 *
 * Works in the browser (window.PWProgression) and in Node (module.exports).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PWProgression = api;
})(typeof window !== "undefined" ? window : this, function () {
  var LOWER = {
    1: "Pain stays under 4 out of 10. Your knee straightens fully. You can do 30 straight leg raises in a row without the knee bending. You can get in and out of bed and a chair on your own and walk safely with your walker, cane, or crutches.",
    2: "Your motion is 80 to 90 percent of your other side. You walk normally without a limp or a walking aid. You can stand on one leg for 30 seconds without losing your balance.",
    3: "Your motion is 90 to 95 percent of your other side. You can squat evenly to chair height. You can do 5 slow step-downs from an 8-inch step on each leg. Your reach-balance test is at least 80 percent of your other side.",
    4: "Your reach-balance test is at least 95 percent of your other side. You can do 25 single-leg squats to a 20-inch box, 25 single-leg calf raises, 25 single-leg bridges, and 15 forward step-downs from an 8-inch step.",
    5: "You can do 12 reps at your target weight on the strength lifts. Your thigh strength is within 30 percent of your other side. You can do 15 single-leg hops in place with soft landings. You can jog 5 minutes and run 1 mile without limping.",
    6: "You can do 8 reps at your higher target weight on the strength lifts. Your single-leg hop test is at least 80 percent of your other side. You can sprint and stop quickly with good control.",
    7: "Your hop tests are at least 95 percent of your other side. Your thigh strength is within 10 percent of your other side. You feel ready to return to your sport, and your therapist and surgeon clear you."
  };
  var GENERAL = {
    1: "Pain stays under 4 out of 10 and settles within a day after your exercises. You can do your exercises with good control. Your therapist or surgeon confirms healing is on track.",
    2: "Your motion is 80 to 90 percent of normal. Daily tasks are getting easier, and pain stays under 4 out of 10 during and after exercise.",
    3: "Your motion is 90 to 95 percent of normal. You can do your exercises through the full range with good form and control.",
    4: "You can do all sets of your strength exercises at the target weight with good form, and pain does not flare the next day.",
    5: "You can handle faster and heavier exercises with good control and no pain or swelling the next day.",
    6: "You can do quick work or sport movements with good control and confidence.",
    7: "Your strength and control are close to normal, and your therapist clears you for full activity."
  };
  var LOWER_REGIONS = { knee: 1, hip: 1, ankle: 1, balance: 1 };

  function group(region) { return LOWER_REGIONS[region] ? "lower" : "general"; }

  // Default "to move on" text for a phase (1-7) and focus region.
  function defaultCriteria(phase, region) {
    var n = Math.max(1, Math.min(7, Math.round(Number(phase) || 1)));
    return (group(region) === "lower" ? LOWER : GENERAL)[n];
  }

  // Every default sentence, for translation packs and tests.
  function allDefaults() {
    var out = [];
    for (var n = 1; n <= 7; n++) { out.push(LOWER[n]); out.push(GENERAL[n]); }
    return out;
  }

  function isDefault(text) {
    var t = String(text || "").trim();
    return allDefaults().indexOf(t) !== -1;
  }

  // Split "to move on" text into goals for a checklist. One goal per line; a single
  // paragraph is split into sentences. A line ending in ":" is a heading.
  // translate(text) returns the patient's language (whole text first, then line by line).
  function goalLines(text, translate) {
    var tr = typeof translate === "function" ? translate : function (x) { return x; };
    var raw = String(text || "").trim();
    if (!raw) return [];
    var parts;
    if (raw.indexOf("\n") !== -1) {
      parts = raw.split(/\n+/).map(function (l) { return tr(l.trim()); });
    } else {
      parts = String(tr(raw)).split(/(?<=[.!?\u3002])\s+(?=\S)/);
    }
    return parts.map(function (l) { return String(l).trim(); }).filter(Boolean).map(function (l) {
      return { text: l, heading: /:$/.test(l) };
    });
  }

  return { defaultCriteria: defaultCriteria, allDefaults: allDefaults, isDefault: isDefault, group: group, goalLines: goalLines };
});
