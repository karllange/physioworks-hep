/*
 * Round Out Program: suggests exercises that complete a home program.
 *
 * Given the exercises already chosen and the clinical text (notes, protocol,
 * directives, program title), it finds the focus region and a difficulty level,
 * then proposes a balanced set from the catalog:
 *   - the focus region: range of motion, flexibility, and strength
 *   - the joint above and the joint below (kinetic chain)
 *   - trunk control and balance once the level allows it
 *
 * Every suggestion goes through the caller's safety check. Blocked exercises are
 * never suggested. Nothing is added on its own: the clinician picks from the list,
 * and the normal add path (with its safety gate) adds what they pick.
 *
 * Works in the browser (window.PWSuggest) and in Node (module.exports) for tests.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PWSuggest = api;
})(typeof window !== "undefined" ? window : this, function () {
  var REGION_LABELS = {
    knee: "knee", hip: "hip", ankle: "ankle and foot", shoulder: "shoulder",
    lumbar: "low back", core: "trunk", cervical: "neck", thoracic: "mid back",
    elbow_wrist: "elbow and wrist", hand: "hand", balance: "balance"
  };

  // Joint above and joint below for each focus region.
  var CHAIN = {
    knee: { above: ["hip"], below: ["ankle"], trunk: true, balance: true },
    hip: { above: ["lumbar", "core"], below: ["knee"], trunk: true, balance: true },
    ankle: { above: ["knee", "hip"], below: [], trunk: false, balance: true },
    shoulder: { above: ["cervical", "thoracic"], below: ["elbow_wrist"], trunk: true, balance: false },
    lumbar: { above: ["thoracic"], below: ["hip"], trunk: true, balance: false },
    core: { above: ["thoracic"], below: ["hip"], trunk: false, balance: false },
    cervical: { above: [], below: ["thoracic", "shoulder"], trunk: false, balance: false },
    thoracic: { above: ["cervical"], below: ["lumbar", "shoulder"], trunk: true, balance: false },
    elbow_wrist: { above: ["shoulder"], below: ["hand"], trunk: false, balance: false },
    hand: { above: ["elbow_wrist"], below: [], trunk: false, balance: false },
    balance: { above: ["hip"], below: ["ankle"], trunk: true, balance: false }
  };

  var REGION_WORDS = [
    ["knee", /\b(knee|tka|tkr|acl|pcl|mcl|meniscus|menisc\w*|patell\w*|quad\w*)\b/i],
    ["hip", /\b(hip|tha|thr|labr\w*|glute\w*|fai)\b/i],
    ["shoulder", /\b(shoulder|rcr|rotator|cuff|labrum|slap|bankart|tsa|rtsa|scapul\w*|impingement)\b/i],
    ["ankle", /\b(ankle|achilles|foot|plantar|calf|ankle sprain|orif ankle)\b/i],
    ["lumbar", /\b(lumbar|low back|lbp|back pain|sciatica|radiculopathy|spine|disc)\b/i],
    ["cervical", /\b(cervical|neck|whiplash)\b/i],
    ["thoracic", /\b(thoracic|mid back|upper back|posture)\b/i],
    ["elbow_wrist", /\b(elbow|wrist|epicondyl\w*|forearm|tennis elbow|golfer)\b/i],
    ["hand", /\b(hand|finger|thumb|grip)\b/i]
  ];

  var LEVEL_NAMES = { 1: "Gentle", 2: "Building", 3: "Advanced" };

  function regionLabel(region) { return REGION_LABELS[region] || String(region || "").replace(/_/g, " "); }

  // 1 = protected or early, 2 = building strength, 3 = advanced or return to activity.
  function exerciseLevel(ex) {
    var mt = String(ex.movementType || "").toLowerCase();
    if (mt === "prom" || mt === "aarom" || mt === "arom" || mt === "stretch" || ex.type === "stretch") return 1;
    if (ex.impact) return 3;
    if (ex.isometric) return 1;
    if (ex.weightBearing || ex.chain === "closed" || ex.category === "balance") return ex.starter ? 2 : 3;
    // Bands, weights, cables, and machines are never early-phase work.
    if (/\b(band|theraband|tubing|weight|weighted|dumbbell|db|kettlebell|cable|resist\w*|machine|press|row|ball)\b/i.test(ex.name || "")) return 2;
    return ex.starter ? 1 : 2;
  }

  function detectLevel(text) {
    var t = String(text || "").toLowerCase();
    if (/\bphase\s*(3|4|5|iii|iv|v)\b|return to (sport|run\w*|play|work)|plyo\w*|advanced|late stage|power/.test(t)) return 3;
    if (/\bphase\s*(1|i)\b|weeks?\s*0|\b0\s*-\s*[2-6]\s*weeks?\b|post[- ]?op|acute|max\w* protection|protection phase|prom only|\bnwb\b|\bttwb\b/.test(t)) return 1;
    if (/\bphase\s*(2|ii)\b|\bwbat\b|\barom\b|strengthen\w*/.test(t)) return 2;
    return 0;
  }

  function detectRegions(text, program, catalogById) {
    var counts = {};
    (program || []).forEach(function (item) {
      var ex = catalogById[item.baseId] || item;
      var cat = ex.category;
      if (cat && CHAIN[cat]) counts[cat] = (counts[cat] || 0) + 2;
    });
    REGION_WORDS.forEach(function (pair) {
      var hits = String(text || "").match(new RegExp(pair[1].source, "gi"));
      if (hits) counts[pair[0]] = (counts[pair[0]] || 0) + hits.length;
    });
    return Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); });
  }

  function isMobility(ex) {
    var mt = String(ex.movementType || "").toLowerCase();
    if (isCardio(ex)) return false;
    return mt === "prom" || mt === "aarom" || mt === "arom";
  }
  function isStretch(ex) { return ex.type === "stretch" || String(ex.movementType || "").toLowerCase() === "stretch"; }
  function isCardio(ex) { return /\b(nu-?step|bike|cycle|treadmill|elliptical)\b/i.test(ex.name || ""); }
  function isStrength(ex) {
    var mt = String(ex.movementType || "").toLowerCase();
    return ex.type === "strength" && mt !== "prom" && mt !== "aarom" && mt !== "arom" && !isCardio(ex);
  }

  function inRegion(ex, region) {
    if (ex.category === region) return true;
    var joints = ex.joints || [];
    return joints.length === 1 && joints[0] === region;
  }

  // Plan of slots: [group, region(s), kind, count, why]
  function slotPlan(focus, level) {
    var chain = CHAIN[focus] || { above: [], below: [], trunk: false, balance: false };
    var L = regionLabel(focus);
    var slots = [];
    var early = level === 1;
    // Generous lists: the clinician picks, so offer several choices per joint.
    slots.push({ group: "focus", regions: [focus], kind: "mobility", count: 4, why: "Range of motion for the " + L });
    slots.push({ group: "focus", regions: [focus], kind: "stretch", count: 3, why: "Flexibility for the " + L });
    slots.push({ group: "focus", regions: [focus], kind: "strength", count: early ? 4 : 6, why: "Strength for the " + L });
    if (chain.above.length) {
      slots.push({ group: "above", regions: chain.above, kind: "strength", count: early ? 3 : 4, why: "Joint above: {region} strength" });
      slots.push({ group: "above", regions: chain.above, kind: "stretch", count: 2, why: "Joint above: {region} flexibility" });
      if (early) slots.push({ group: "above", regions: chain.above, kind: "mobility", count: 2, why: "Joint above: {region} mobility" });
    }
    if (chain.below.length) {
      slots.push({ group: "below", regions: chain.below, kind: "mobility", count: 2, why: "Joint below: {region} mobility" });
      slots.push({ group: "below", regions: chain.below, kind: "strength", count: early ? 2 : 3, why: "Joint below: {region} strength" });
      slots.push({ group: "below", regions: chain.below, kind: "stretch", count: 1, why: "Joint below: {region} flexibility" });
    }
    if (chain.trunk) slots.push({ group: "whole", regions: ["core", "lumbar"], kind: "strength", count: early ? 2 : 3, why: "Trunk control to support the " + L });
    if (chain.balance && level >= 2) slots.push({ group: "whole", regions: ["balance", "ankle"], kind: "balance", count: 2, why: "Balance and single-leg control" });
    return slots;
  }

  function kindMatches(ex, kind) {
    if (kind === "mobility") return isMobility(ex);
    if (kind === "stretch") return isStretch(ex);
    if (kind === "strength") return isStrength(ex);
    if (kind === "balance") return ex.category === "balance" || (ex.weightBearing && /balance|single[- ]leg|stance|tandem/i.test(ex.name || ""));
    return false;
  }

  /**
   * suggest(options) -> { focus, level, levelName, regions, suggestions[], blockedCount }
   * options.catalog   exercises.json entries
   * options.program   current program items ({ baseId, name, ... })
   * options.text      clinical text used to find the region and level
   * options.safety    function(exercise) -> { status: "ok" | "warn" | "block" }
   * options.focus     optional region override
   * options.level     optional level override (1-3)
   */
  function suggest(options) {
    var opts = options || {};
    var catalog = (opts.catalog || []).filter(function (ex) { return ex && ex.id && !ex.needsReview; });
    var byId = {};
    catalog.forEach(function (ex) { byId[ex.id] = ex; });
    var program = opts.program || [];
    var text = String(opts.text || "");
    var regions = detectRegions(text, program, byId);
    var focus = opts.focus && CHAIN[opts.focus] ? opts.focus : (regions[0] || "");
    if (!focus) return { focus: "", level: 0, levelName: "", regions: regions, suggestions: [], blockedCount: 0 };

    var level = Number(opts.level) || detectLevel(text);
    if (!level) {
      var lv = program.map(function (item) { return byId[item.baseId] ? exerciseLevel(byId[item.baseId]) : 0; }).filter(Boolean);
      level = lv.length ? Math.max(1, Math.min(3, Math.round(lv.reduce(function (a, b) { return a + b; }, 0) / lv.length))) : 2;
    }

    var safety = typeof opts.safety === "function" ? opts.safety : function () { return { status: "ok" }; };
    var taken = {};
    program.forEach(function (item) { if (item.baseId) taken[item.baseId] = true; });
    var takenNames = {};
    program.forEach(function (item) { takenNames[String(item.name || "").toLowerCase()] = true; });
    var coveredMotions = {};
    program.forEach(function (item) {
      var ex = byId[item.baseId];
      (ex && ex.motions || []).forEach(function (m) { coveredMotions[m] = true; });
    });

    var blocked = {};
    var verdicts = {};
    function verdict(ex) {
      if (!verdicts[ex.id]) {
        var v = safety(ex) || { status: "ok" };
        verdicts[ex.id] = v;
        if (v.status === "block") blocked[ex.id] = true;
      }
      return verdicts[ex.id];
    }

    var suggestions = [];
    slotPlan(focus, level).forEach(function (slot) {
      var pool = catalog.filter(function (ex) {
        if (taken[ex.id] || takenNames[String(ex.name || "").toLowerCase()]) return false;
        if (!slot.regions.some(function (r) { return inRegion(ex, r); })) return false;
        if (!kindMatches(ex, slot.kind)) return false;
        if (exerciseLevel(ex) > level) return false;
        return verdict(ex).status !== "block";
      });
      for (var n = 0; n < slot.count && pool.length; n++) {
        pool.sort(function (a, b) { return score(b) - score(a) || String(a.name).localeCompare(String(b.name)); });
        var pick = pool.shift();
        taken[pick.id] = true;
        takenNames[String(pick.name || "").toLowerCase()] = true;
        (pick.motions || []).forEach(function (m) { coveredMotions[m] = true; });
        var v = verdict(pick);
        suggestions.push({
          id: pick.id,
          name: pick.name,
          category: pick.category,
          group: slot.group,
          kind: slot.kind,
          why: slot.why.replace("{region}", regionLabel(slot.regions.filter(function (r) { return inRegion(pick, r); })[0] || slot.regions[0])),
          level: exerciseLevel(pick),
          caution: v.status === "warn",
          verdict: v
        });
        pool = pool.filter(function (ex) { return !taken[ex.id]; });
      }
    });

    function score(ex) {
      var s = 0;
      var lv = exerciseLevel(ex);
      s += lv === level ? 3 : lv === level - 1 ? 2 : 1;
      // The Starter 50 are the clinic's go-to exercises: prefer them at every level.
      if (ex.starter) s += level === 1 ? 2 : 1.5;
      if (verdict(ex).status === "ok") s += 2;
      var fresh = (ex.motions || []).some(function (m) { return !coveredMotions[m]; });
      if (fresh) s += 2;
      if (/\b(seated|supine|standing|prone|side[- ]lying)\b/i.test(ex.name || "")) s += 0.25;
      return s;
    }

    return {
      focus: focus,
      level: level,
      levelName: LEVEL_NAMES[level],
      regions: regions,
      suggestions: suggestions,
      blockedCount: Object.keys(blocked).length
    };
  }

  // Words that mean "build me a program" rather than naming one exercise.
  var INTENT = /\b(exercises|program|routine|hep|protocol|rehab\w*|post[- ]?op|status post|s\/p|workout)\b|\b(i want|we want|let'?s|going to|start (?:on|with)|work on)\b/i;

  function phaseOfTitle(analyze, title) {
    var a = analyze(title || "");
    return a && a.phase && a.phase.number ? a.phase.number : 1;
  }

  // Picks a balanced set from suggest() results: focus range of motion,
  // flexibility, and strength first, then the joint above and below, then trunk.
  function balancedPicks(result, limit) {
    var quota = [
      ["focus", "mobility", 2], ["focus", "strength", 3], ["focus", "stretch", 1],
      ["above", "strength", 1], ["below", "*", 1], ["whole", "*", 1],
      ["above", "*", 1], ["focus", "*", 2]
    ];
    var picked = [];
    var used = {};
    quota.forEach(function (q) {
      var n = 0;
      result.suggestions.forEach(function (sug) {
        if (picked.length >= limit || n >= q[2] || used[sug.id]) return;
        if (sug.group !== q[0] || (q[1] !== "*" && sug.kind !== q[1]) || sug.caution) return;
        used[sug.id] = true;
        picked.push(sug);
        n++;
      });
    });
    return picked.slice(0, limit);
  }

  /**
   * buildPlan(options) -> null or { source, title, protocol, focus, level, side, items[] }
   * Turns "TKA exercises for the right knee" into a full program: the matching
   * protocol's exercises (with its doses) when one exists, topped up to a full
   * program with balanced suggestions that favor the Starter 50.
   * options: catalog, registry (protocols.json), text, analyze(text), safety(ex),
   *          existingIds (already in the program or named), target (default 8),
   *          safetyFor(text) -> safety function that also applies a protocol's precautions
   */
  function buildPlan(options) {
    var opts = options || {};
    var text = String(opts.text || "");
    var analyze = typeof opts.analyze === "function" ? opts.analyze : function () { return {}; };
    var catalog = opts.catalog || [];
    var byId = {};
    catalog.forEach(function (ex) { byId[ex.id] = ex; });
    var safety = typeof opts.safety === "function" ? opts.safety : function () { return { status: "ok" }; };
    var target = opts.target || 8;
    var existing = {};
    (opts.existingIds || []).forEach(function (id) { existing[id] = true; });
    var a = analyze(text) || {};
    var regionHit = detectRegions(text, [], byId)[0] || "";
    var hasIntent = INTENT.test(text);
    if (!a.surgery && !(regionHit && hasIntent)) return null;

    var plan = {
      source: "region",
      title: "",
      protocol: null,
      focus: a.surgery && CHAIN[a.surgery.joint] ? a.surgery.joint : regionHit,
      level: 0,
      side: a.side === "Left" || a.side === "Right" ? a.side : "",
      items: []
    };

    if (a.surgery) {
      var wantPhase = a.phase && a.phase.number ? a.phase.number : 1;
      var candidates = (opts.registry || []).filter(function (entry) {
        var t = analyze(entry.protocol_title || "");
        return t && t.surgery && t.surgery.id === a.surgery.id;
      });
      candidates.sort(function (x, y) {
        var dx = Math.abs(phaseOfTitle(analyze, x.protocol_title) - wantPhase);
        var dy = Math.abs(phaseOfTitle(analyze, y.protocol_title) - wantPhase);
        if (dx !== dy) return dx - dy;
        if ((x.type === "surgeon") !== (y.type === "surgeon")) return x.type === "surgeon" ? -1 : 1;
        return (y.exercise_ids || []).length - (x.exercise_ids || []).length;
      });
      var entry = candidates[0];
      if (entry) {
        // Check everything against the protocol's own precautions, not just the dictated words.
        if (typeof opts.safetyFor === "function") {
          safety = opts.safetyFor([text, entry.protocol_title, entry.phase, entry.precautions].filter(Boolean).join("\n"));
        }
        plan.source = "protocol";
        plan.protocol = entry;
        plan.title = entry.protocol_title;
        plan.level = Math.min(3, phaseOfTitle(analyze, entry.protocol_title));
        (entry.exercise_ids || []).forEach(function (id) {
          var ex = byId[id];
          if (!ex || existing[id]) return;
          if ((safety(ex) || {}).status === "block") return;
          existing[id] = true;
          var dose = {};
          var d = (entry.exercise_doses || {})[id] || {};
          Object.keys(entry.default_dosing || {}).forEach(function (k) { dose[k] = entry.default_dosing[k]; });
          Object.keys(d).forEach(function (k) { dose[k] = d[k]; });
          plan.items.push({ id: id, name: ex.name, category: ex.category, why: "From the " + entry.protocol_title + " protocol", dose: dose });
        });
      }
    }

    if (plan.items.length < Math.min(target, 7) && plan.focus) {
      var result = suggest({
        catalog: catalog,
        program: Object.keys(existing).map(function (id) { return { baseId: id, name: byId[id] ? byId[id].name : id }; }),
        text: text,
        focus: plan.focus,
        level: plan.level || undefined,
        safety: safety
      });
      plan.level = plan.level || result.level;
      balancedPicks(result, target - plan.items.length).forEach(function (sug) {
        plan.items.push({ id: sug.id, name: sug.name, category: sug.category, why: sug.why, dose: null });
      });
    }
    if (!plan.title) plan.title = regionLabel(plan.focus).replace(/^./, function (c) { return c.toUpperCase(); }) + " program";
    return plan.items.length ? plan : null;
  }

  return {
    suggest: suggest,
    buildPlan: buildPlan,
    INTENT: INTENT,
    detectLevel: detectLevel,
    detectRegions: detectRegions,
    exerciseLevel: exerciseLevel,
    regionLabel: regionLabel,
    CHAIN: CHAIN,
    LEVEL_NAMES: LEVEL_NAMES
  };
});
