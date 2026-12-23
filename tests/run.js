#!/usr/bin/env node
/*
 * One-command test run:  node tests/run.js
 * Engine + catalog tests run in plain Node. Add --browser to also run the
 * headless page test (tests/browser.js, needs puppeteer-core and Chrome).
 */
const assert = require("assert");
const path = require("path");
const fs = require("fs");
const H = require("../hep-safety.js");

const ROOT = path.join(__dirname, "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "exercises.json"), "utf8"));
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, "protocols.json"), "utf8"));
const byName = name => {
  // A renamed exercise keeps its old name in aliases.
  const want = name.toLowerCase();
  const ex = catalog.find(e => e.name.toLowerCase() === want)
    || catalog.find(e => (e.aliases || []).some(a => String(a).toLowerCase() === want));
  if (!ex) throw new Error("catalog missing " + name);
  return ex;
};
const byId = id => {
  const ex = catalog.find(e => e.id === id);
  if (!ex) throw new Error("catalog missing " + id);
  return ex;
};
const evaluateText = (text, ex, side) => {
  const a = H.analyzeProtocolText(text);
  return H.evaluateExercise(ex, a.rules, { surgicalSide: a.side, surgicalJoint: a.surgery && a.surgery.joint }, side);
};

const results = [];
const pending = [];
function test(name, fn) {
  try {
    const out = fn();
    if (out && typeof out.then === "function") {
      pending.push(out.then(() => results.push({ name, ok: true }), err => results.push({ name, ok: false, err })));
      return;
    }
    results.push({ name, ok: true });
  } catch (err) { results.push({ name, ok: false, err }); }
}

// --- Audit regression cases -------------------------------------------------
test("'Ankle pumps not allowed' blocks Ankle Pumps (catalog and custom)", () => {
  const ev = evaluateText("Ankle pumps not allowed.", byName("Ankle Pumps"));
  assert.strictEqual(ev.status, "block");
  assert.match(ev.reasons[0].source, /Ankle pumps not allowed/);
  const custom = evaluateText("Ankle pumps not allowed.", { name: "Ankle Pumps", category: "ankle" });
  assert.strictEqual(custom.status, "block");
  assert.strictEqual(evaluateText("Ankle pumps not allowed.", byName("Heel Slide")).status, "ok");
});

test("Negation forms: no / avoid / do not / don't / without / prohibited", () => {
  const squat = byName("Squat");
  ["No squats.", "Avoid squats.", "Do not perform squats.", "Don't squat.", "Squats are prohibited.", "Without squats for 6 weeks."].forEach(text => {
    assert.strictEqual(evaluateText(text, squat).status, "block", text);
  });
  assert.strictEqual(evaluateText("Quad sets and ankle pumps not allowed.", byName("Quad Set with Towel Roll")).status, "block");
});

const ACL_SAMPLE = "Left ACL reconstruction with patellar tendon graft. Phase I, weeks 0-2. WBAT in brace locked in extension. "
  + "No open-chain knee extension (no long arc quads) for 12 weeks. Avoid active knee extension 90-40 degrees. "
  + "Quad sets, SLR, heel slides, patellar mobs, ankle pumps.";

test("ACL sample: captures surgery, phase, side and restrictions; Long Arc Quad blocked", () => {
  const a = H.analyzeProtocolText(ACL_SAMPLE);
  assert.strictEqual(a.surgery.id, "acl");
  assert.strictEqual(a.phase.number, 1);
  assert.deepStrictEqual(a.phase.weeks, [0, 2]);
  assert.strictEqual(a.side, "Left");
  assert.ok(a.rules.some(r => r.kind === "no_okc_extension"), "open-chain rule");
  assert.ok(a.rules.some(r => r.kind === "no_active" && r.joint === "knee"), "active extension rule");
  const laq = evaluateText(ACL_SAMPLE, byName("Long Arc Quad"));
  assert.strictEqual(laq.status, "block");
  assert.ok(laq.reasons.every(r => r.source), "every block shows the matched restriction text");
  assert.notStrictEqual(evaluateText(ACL_SAMPLE, byName("Heel Slide")).status, "block");
  assert.notStrictEqual(evaluateText(ACL_SAMPLE, byName("Quad Set with Towel Roll")).status, "block");
});

test("'RCR PROM only' blocks active shoulder flexion, allows PROM/pendulum", () => {
  const text = "Right RCR PROM only.";
  assert.strictEqual(evaluateText(text, byName("Scapular Plane Shoulder Elevation < 90°")).status, "block");
  assert.strictEqual(evaluateText(text, byName("Wand Shoulder Flexion")).status, "block");
  assert.strictEqual(evaluateText(text, byName("Standing Scaption (Full Can)")).status, "block");
  assert.strictEqual(evaluateText(text, byName("Standing Pendulum")).status, "ok");
  assert.strictEqual(evaluateText(text, byId("supine-passive-external-rotation")).status, "ok");
  assert.strictEqual(evaluateText(text, byName("Ankle Pumps")).status, "ok");
});

test("'Left TKA. Right knee…' resolves Left with a wrong-side warning", () => {
  const a = H.analyzeProtocolText("Left TKA. Right knee pain with stairs, monitor.");
  assert.strictEqual(a.side, "Left");
  assert.ok(a.warnings.some(w => /Wrong-side/.test(w)));
  const b = H.analyzeProtocolText("s/p R TKA 10/2. WBAT.");
  assert.strictEqual(b.side, "Right");
  const c = H.analyzeProtocolText("TKA phase 1.");
  assert.strictEqual(c.side, "Unknown");
  assert.ok(c.warnings.length, "unknown side warns instead of defaulting to Bilateral");
});

test("Phases I-VII parse (roman and arabic), plus week ranges", () => {
  const cases = { "Phase I": 1, "Phase II": 2, "Phase III": 3, "Phase IV": 4, "Phase V": 5, "Phase VI": 6, "Phase VII": 7, "phase 5": 5, "Phase 6:": 6, "PHASE 7 (16-20 weeks)": 7, "Phase Four": 4 };
  Object.entries(cases).forEach(([text, n]) => assert.strictEqual(H.detectPhase(text).number, n, text));
  assert.deepStrictEqual(H.detectPhase("Weeks 6-12").weeks, [6, 12]);
  assert.deepStrictEqual(H.detectPhase("6 to 12 weeks").weeks, [6, 12]);
  assert.ok(H.detectPhase("Phase V then Phase VI").multiple);
});

test("Every surgery type in protocols.json is detected from its title", () => {
  const titles = [...new Set(registry.filter(e => e.type === "surgeon").map(e => e.protocol_title.replace(/\s*[-–]\s*Phase.*$/i, "")))];
  assert.ok(titles.length >= 12, "expected 12 surgeon procedures, found " + titles.length);
  titles.forEach(title => assert.ok(H.detectSurgeries(title).length, "not detected: " + title));
  const expect = {
    "Advanced Meniscal Repair": "advanced_meniscal", "Simple Meniscal Repair": "simple_meniscal", "Meniscectomy": "meniscectomy",
    "Hip Labral Repair": "hip_labral", "Shoulder Labrum Repair": "shoulder_labrum", "MPFL Reconstruction": "mpfl",
    "Patellar tendon repair": "patella_quad", "Tibial plateau fracture ORIF": "tibial_plateau", "Achilles repair": "achilles", "Right TKR": "tka"
  };
  Object.entries(expect).forEach(([text, id]) => assert.strictEqual(H.detectSurgeries(text)[0].id, id, text));
});

test("NWB blocks weight-bearing lower-extremity work; no impact blocks hops", () => {
  assert.strictEqual(evaluateText("Achilles repair. NWB in boot.", byName("Squat")).status, "block");
  assert.strictEqual(evaluateText("Achilles repair. NWB in boot.", byName("Ankle Pumps")).status, "ok");
  assert.strictEqual(evaluateText("No impact or jumping until 16 weeks.", byName("Mini Hops")).status, "block");
});

test("Exercises on the non-operative limb are not blocked by operative-limb rules", () => {
  const text = "Right RCR PROM only.";
  const other = evaluateText(text, byName("Wand Shoulder Flexion"), "Left");
  assert.notStrictEqual(other.status, "block");
  assert.ok(other.reasons.every(r => r.kind === "wrong_side"), "only a wrong-side caution remains");
  assert.strictEqual(evaluateText(text, byName("Wand Shoulder Flexion"), "Right").status, "block");
  assert.strictEqual(evaluateText(text, byName("Wand Shoulder Flexion"), "Bilateral").status, "block");
});

test("Qualified restrictions warn instead of over-blocking (registry false positives)", () => {
  // Angle-limited: keep within the limit, do not block the whole joint.
  assert.strictEqual(evaluateText("Rotator cuff repair. No ER > 30°.", byName("Rotator Cuff Series")).status, "warn");
  assert.strictEqual(evaluateText("ACL reconstruction. No resisted knee extension past 60°.", byName("SL Balance Reaches")).status !== "block", true);
  // Motion-specific resisted limits apply to those motions only.
  const rcr = "Rotator cuff repair. No resisted elbow flex, shoulder flex, or supination horizontal adduction.";
  assert.notStrictEqual(evaluateText(rcr, byName("Band External Rotation at 0° with Towel Roll")).status, "block");
  // Duration-qualified avoidance is a caution.
  assert.strictEqual(evaluateText("Avoid standing and walking for a prolonged period.", byId("ankle-104")).status, "warn");
  // Mid-sentence "without" describes a progression; leading "without" still prohibits.
  assert.notStrictEqual(evaluateText("Begin in CAM boot > shoe with wedge > shoe without wedges.", byName("Squat")).status, "block");
  assert.strictEqual(evaluateText("Without squats for 6 weeks.", byName("Squat")).status, "block");
  // Long restriction clauses do not match a short alias inside them.
  assert.notStrictEqual(evaluateText("TKA. Avoid putting pillows or towel rolls under knee to promote extension.", byName("Prone Knee Extension Hang")).status, "block");
  // The TKA precaution is about sleeping or resting on a towel roll; quad sets over a towel roll stay allowed.
  ["TKA. Avoid putting pillows or towel rolls under knee to promote extension.",
   "TKA. Do not sleep or rest with a pillow or towel roll under the knee; keep the knee straight at rest to promote extension. A towel roll under the knee during quad sets is fine."]
    .forEach(text => assert.strictEqual(evaluateText(text, byName("Quad Set with Towel Roll")).status, "ok", text));
  // Scapular drills under shoulder PROM only: caution, not block. Glenohumeral active motion still blocks.
  assert.strictEqual(evaluateText("RCR: PROM only.", byName("Scapular Retraction and Depression")).status, "warn");
  assert.strictEqual(evaluateText("RCR: PROM only.", byName("Wand Shoulder Flexion")).status, "block");
});

// --- Catalog ------------------------------------------------------------------
test("Every exercise has a structured movementType and joint list", () => {
  catalog.forEach(e => {
    assert.ok(H.MOVEMENT_TYPES.includes(e.movementType), e.id + " movementType");
    // Eye-only drills (pursuit, saccades, convergence) move no joint, per the December 2026 clinical audit.
    assert.ok(Array.isArray(e.joints) && (e.joints.length || e.exerciseType === "Vestibular"), e.id + " joints");
    assert.strictEqual(e.type, ["Stretch", "PROM"].includes(e.movementType) ? "stretch" : "strength", e.id + " type");
  });
  assert.strictEqual(byName("Standing Pendulum").movementType, "PROM");
  assert.strictEqual(byName("Standing Pendulum").type, "stretch");
});

test("Catalog cleanup: removed rows are gone and no protocol references a missing id", () => {
  const removals = Object.keys(require("../scripts/catalog_removals.json")).concat(["lat-pull-down", "dip-bar-assisted-slant-board-squat"]);
  const ids = new Set(catalog.map(e => e.id));
  removals.forEach(id => assert.ok(!ids.has(id), "still present: " + id));
  assert.ok(ids.has("lat-pulldown") && ids.has("dip-bar-assisted-slantboard-squat"));
  registry.forEach(entry => (entry.exercise_ids || []).forEach(id => assert.ok(ids.has(id), entry.id + " -> " + id)));
  registry.forEach(entry => Object.keys(entry.exercise_doses || {}).forEach(id => assert.ok(ids.has(id), entry.id + " dose -> " + id)));
  const { execFileSync } = require("child_process");
  execFileSync(process.execPath, [path.join(ROOT, "scripts/classify_catalog.js"), "--check"], { stdio: "pipe" });
});

// --- Zero-PHI -----------------------------------------------------------------
test("scrubPHI removes names, DOB/dates, phone, email, MRN and addresses", () => {
  const input = "Patient John Smith, DOB 03/14/1962, MRN 00482913. Call 425-555-0199 or jsmith@example.com. Lives at 1234 Maple Ave, Seattle WA 98101. Mrs. Garcia seen 2026-10-30.";
  const out = H.scrubPHI(input).text;
  ["John", "Smith", "03/14/1962", "00482913", "425-555-0199", "jsmith@example.com", "1234 Maple Ave", "98101", "Garcia", "2026-10-30"].forEach(s => assert.ok(!out.includes(s), "leaked " + s + " -> " + out));
  const clinical = "Phase 2, weeks 6-12. Flexion limited to 90 deg. 3 sets of 10 reps. Pt should ice 15 min.";
  assert.strictEqual(H.scrubPHI(clinical).text, clinical, "clinical text untouched");
});

// --- Compact share payload ------------------------------------------------------
test("Compact payload round-trips 20 exercises and stays QR-sized", () => {
  const ids = catalog.slice(0, 20).map(e => e.id);
  const program = {
    code: "PW-AB12", clinic: "PhysioWorks", directiveIds: ["ice", "elevation"], title: "Knee Phase 1", notes: "Ice after.",
    exercises: ids.map((id, i) => ({ id, sets: 3, reps: 10, hold: i % 2 ? "5s" : "", side: i % 3 ? "Left" : "Bilateral", freq: "Daily (7x/wk)" }))
      .concat([{ id: "custom", name: "Towel Roll Calf Stretch", sets: 2, reps: 3, hold: "30s", side: "Right", freq: "2x/day" }])
  };
  const enc = H.encodeCompactProgram(program);
  const dec = H.decodeCompactProgram(enc);
  assert.strictEqual(dec.exercises.length, 21);
  assert.strictEqual(dec.exercises[20].name, "Towel Roll Calf Stretch");
  assert.strictEqual(dec.exercises[1].side, "Left");
  assert.strictEqual(dec.exercises[1].hold, "5s");
  assert.strictEqual(dec.title, "Knee Phase 1");
  assert.deepStrictEqual(dec.directiveIds, ["ice", "elevation"]);
  assert.ok(/^[\x20-\x7e]+$/.test(enc), "ASCII only");
  const url = "https://karllange.github.io/physioworks-hep/patient.html#p=" + enc;
  assert.ok(url.length < 1200, "URL length " + url.length);
});

// --- Round Out Program suggestions (scripts/program-suggest.js) --------------
const PWSuggest = require("../scripts/program-suggest.js");
const suggestFor = (text, programIds) => {
  const a = H.analyzeProtocolText(text);
  const ctx = { surgicalSide: a.side, surgicalJoint: a.surgery && a.surgery.joint };
  const program = (programIds || []).map(id => ({ baseId: id, name: catalog.find(e => e.id === id).name }));
  return PWSuggest.suggest({ catalog, program, text, safety: ex => H.evaluateExercise(ex, a.rules, ctx, "Bilateral") });
};

test("Round Out: knee program adds joint above and below, nothing duplicated or blocked", () => {
  const r = suggestFor("Right TKA, Phase 1, weeks 0-2. WBAT. Ice and elevate.", ["knee-101", "knee-102"]);
  assert.strictEqual(r.focus, "knee");
  assert.strictEqual(r.level, 1);
  assert.ok(r.suggestions.length >= 6, "only " + r.suggestions.length);
  assert.ok(r.suggestions.some(s => s.group === "above" && s.category === "hip"), "no hip suggestion");
  assert.ok(r.suggestions.some(s => s.group === "below" && s.category === "ankle"), "no ankle suggestion");
  const ids = r.suggestions.map(s => s.id);
  assert.strictEqual(new Set(ids).size, ids.length, "duplicate suggestion");
  assert.ok(!ids.includes("knee-101") && !ids.includes("knee-102"), "suggested an exercise already in the program");
  assert.ok(r.suggestions.every(s => s.verdict.status !== "block"), "suggested a blocked exercise");
  assert.ok(r.suggestions.every(s => s.level <= 1), "phase 1 got a harder exercise");
});

test("Round Out: covers range of motion, flexibility, and strength for the focus area", () => {
  const r = suggestFor("Knee pain, phase 2, strengthening.", []);
  const kinds = new Set(r.suggestions.filter(s => s.group === "focus").map(s => s.kind));
  ["mobility", "stretch", "strength"].forEach(k => assert.ok(kinds.has(k), "missing " + k));
  assert.ok(r.suggestions.some(s => s.group === "whole"), "no trunk or balance at phase 2");
});

test("Round Out: RCR 'PROM only' never suggests blocked active shoulder work", () => {
  const text = "Right rotator cuff repair, Phase 1. PROM only. No AROM. No active IR.";
  const r = suggestFor(text, []);
  assert.strictEqual(r.focus, "shoulder");
  assert.strictEqual(r.level, 1);
  r.suggestions.forEach(s => assert.notStrictEqual(s.verdict.status, "block", s.name));
  assert.ok(r.blockedCount > 0, "expected the protocol to block some shoulder exercises");
});

// Phase 1 band work only where a Dr. Carson protocol uses it in phase 1 (phases follow those protocols).
const carsonPhase1 = new Set(registry.filter(p => p.source === "Dr. Carson" && /\(Phase 1\b/.test(p.protocol_title))
  .flatMap(p => p.exercise_ids || []));
test("Round Out: banded and weighted work is never treated as early phase", () => {
  catalog.filter(ex => /\b(band|dumbbell|weighted|cable)\b/i.test(ex.name) && !ex.isometric && !carsonPhase1.has(ex.id))
    .forEach(ex => assert.ok(PWSuggest.exerciseLevel(ex) >= 2, ex.name));
});

// --- COMEBACK phases (scripts/phases.js, exercises.json "phase") -------------
const PWPhases = require("../scripts/phases.js");

test("Every catalog exercise has one COMEBACK phase from 1 to 7", () => {
  const bad = catalog.filter(ex => !Number.isInteger(ex.phase) || ex.phase < 1 || ex.phase > 7).map(ex => ex.id);
  assert.deepStrictEqual(bad, []);
  assert.strictEqual(PWPhases.PHASES.length, 7);
  for (let n = 1; n <= 7; n++) assert.ok(catalog.some(ex => ex.phase === n), "no exercise in phase " + n);
  assert.ok(PWPhases.badge(3).includes(">3<") && PWPhases.badge(3).includes("Move well"));
});

test("Round Out reads phases 1 to 7 and never suggests a later phase", () => {
  assert.strictEqual(PWSuggest.detectLevel("ACL reconstruction (Phase 6: Deceleration)"), 6);
  assert.strictEqual(PWSuggest.detectLevel("Phase IV, progressive overload"), 4);
  assert.strictEqual(PWSuggest.detectLevel("Return to sport testing"), 7);
  assert.strictEqual(PWSuggest.detectLevel("Calm and protect, post-op week 1"), 1);
  [2, 5].forEach(level => {
    const r = PWSuggest.suggest({ catalog, program: [], text: "knee", focus: "knee", level });
    assert.strictEqual(r.level, level);
    assert.ok(r.suggestions.length >= 6, "phase " + level + " gave " + r.suggestions.length);
    r.suggestions.forEach(s => assert.ok(s.level <= level, s.name + " is phase " + s.level));
  });
});

test("Every joint has range of motion and resistance options", () => {
  const has = (cat, pred) => catalog.some(ex => ex.category === cat && pred(ex));
  const rom = ex => ["AROM", "AAROM", "PROM"].includes(ex.movementType);
  const res = ex => ex.movementType === "Resisted";
  ["shoulder", "elbow_wrist", "hand", "hip", "knee", "ankle", "cervical", "lumbar"].forEach(cat => {
    assert.ok(has(cat, rom), cat + " has no range of motion exercise");
    assert.ok(has(cat, res), cat + " has no resisted exercise");
  });
});

test("Plan builder: 'TKA exercises for the right knee' builds a full protocol program", () => {
  const text = "Okay I want to do some TKA exercises for the right knee";
  const a = H.analyzeProtocolText(text);
  const plan = PWSuggest.buildPlan({ catalog, registry, text, analyze: H.analyzeProtocolText,
    safetyFor: t => { const b = H.analyzeProtocolText(t); return ex => H.evaluateExercise(ex, b.rules, { surgicalSide: b.side, surgicalJoint: b.surgery && b.surgery.joint }, "Bilateral"); },
    safety: ex => H.evaluateExercise(ex, a.rules, {}, "Bilateral") });
  assert.ok(plan, "no plan");
  assert.strictEqual(plan.source, "protocol");
  assert.match(plan.title, /TKA|Knee Arthroplasty/);
  assert.strictEqual(plan.side, "Right");
  assert.ok(plan.items.length >= 6, "only " + plan.items.length);
  assert.ok(!plan.items.some(i => /knee circles/i.test(i.name)), "picked Knee Circles");
});

test("Plan builder: RCR top-up respects the protocol's No AROM precaution", () => {
  const text = "rotator cuff repair right shoulder";
  const safetyFor = t => { const b = H.analyzeProtocolText(t); return ex => H.evaluateExercise(ex, b.rules, { surgicalSide: b.side, surgicalJoint: b.surgery && b.surgery.joint }, "Bilateral"); };
  const plan = PWSuggest.buildPlan({ catalog, registry, text, analyze: H.analyzeProtocolText, safetyFor, safety: safetyFor(text) });
  assert.ok(plan && plan.protocol, "no protocol plan");
  const check = safetyFor([text, plan.protocol.protocol_title, plan.protocol.phase, plan.protocol.precautions].join("\n"));
  plan.items.forEach(i => assert.notStrictEqual(check(catalog.find(e => e.id === i.id)).status, "block", i.name));
});

test("Plan builder: region requests get 6+ balanced exercises, mostly Starter 50", () => {
  const plan = PWSuggest.buildPlan({ catalog, registry, text: "low back pain program", analyze: H.analyzeProtocolText });
  assert.ok(plan && plan.items.length >= 6);
  const starters = plan.items.filter(i => catalog.find(e => e.id === i.id).starter).length;
  assert.ok(starters >= plan.items.length / 2, "starters " + starters);
  assert.strictEqual(PWSuggest.buildPlan({ catalog, registry, text: "Left quad sets and heel slides", analyze: H.analyzeProtocolText }), null);
});

// --- Round 2: tags, body areas, phase ranges, share format, progression ---------
test("Every exercise has tags, body areas, and a phase range", () => {
  const bad = catalog.filter(ex => !Array.isArray(ex.tags) || !ex.tags.length || !Array.isArray(ex.regions) || !ex.regions.includes(ex.category)
    || !(ex.phase_max >= ex.phase && ex.phase_max <= 7)).map(ex => ex.id);
  assert.deepStrictEqual(bad, []);
  assert.ok(catalog.filter(ex => ex.category === "vestibular").length >= 30, "vestibular exercises missing");
  for (let n = 4; n <= 7; n++) assert.ok(catalog.filter(ex => ex.phase <= n && n <= ex.phase_max).length >= 100, "too few exercises fit phase " + n);
});

test("Share link carries edited instructions, phase, and next step, and old links still decode", () => {
  const program = { code: "PW-AB12", clinic: "Kent", directiveIds: [], customDirectives: [], title: "", notes: "", phase: 3, nextStep: "Walk 20 minutes",
    exercises: [{ id: "knee-101", sets: 2, reps: 10, hold: "5s", side: "Left", freq: "", cues: ["Towel under the knee", "Push down: 5 s"] }, { id: "knee-102", sets: 3, reps: 10, hold: "", side: "Right", freq: "Daily (7x/wk)" }] };
  const out = H.decodeCompactProgram(H.encodeCompactProgram(program));
  assert.deepStrictEqual(out.exercises[0].cues, ["Towel under the knee", "Push down: 5 s"]);
  assert.strictEqual(out.exercises[1].cues, null);
  assert.strictEqual(out.phase, 3);
  assert.strictEqual(out.nextStep, "Walk 20 minutes");
  const legacy = H.decodeCompactProgram("2~PW-AB12~Kent~ice~knee-101:2:10:5s:L:D");
  assert.strictEqual(legacy.exercises[0].cues, null);
  assert.strictEqual(legacy.phase, 0);
});

test("Progression defaults exist for every phase and are translated", () => {
  const PR = require("../scripts/progression.js");
  for (let n = 1; n <= 7; n++) {
    assert.ok(PR.defaultCriteria(n, "knee").length > 40);
    assert.ok(PR.defaultCriteria(n, "shoulder").length > 40);
    assert.notStrictEqual(PR.defaultCriteria(n, "knee"), PR.defaultCriteria(n, "shoulder"));
  }
  const vm = require("vm");
  const sandbox = { window: {}, document: { querySelector: () => null, head: { appendChild() {} } }, Promise };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "scripts", "i18n.js"), "utf8"), sandbox);
  ["es", "ru", "uk"].forEach(code => {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "i18n", code + ".js"), "utf8"), sandbox);
    PR.allDefaults().forEach(text => assert.ok(sandbox.PWI18N.hasText(code, text), code + " missing: " + text.slice(0, 40)));
  });
});

test("Named protocol phases map to COMEBACK by name, not by the protocol's own number", () => {
  assert.strictEqual(PWSuggest.detectLevel("Meniscectomy (Phase 1: Functional Restoration)"), 3);
  assert.strictEqual(PWSuggest.detectLevel("Meniscectomy (Phase 2: Progressive Overload)"), 4);
  assert.strictEqual(PWSuggest.detectLevel("Rotator Cuff Repair (Phase 5: Deceleration)"), 6);
  assert.strictEqual(PWSuggest.detectLevel("TKA (Phase 4: High Level Adult)"), 5);
  assert.strictEqual(PWSuggest.detectLevel("Rotator Cuff Repair (Phase 2: Supraspinatus Precautions:)"), 2);
  assert.strictEqual(PWSuggest.detectLevel("Rotator Cuff Progressive Strengthening (Phase 3)"), 3);
});

test("Every protocol phase with criteria has plain-language patient goals, translated", () => {
  const protocols = require("../protocols.json");
  const PR = require("../scripts/progression.js");
  const vm = require("vm");
  const sandbox = { window: {}, document: { querySelector: () => null, head: { appendChild() {} } }, Promise };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "scripts", "i18n.js"), "utf8"), sandbox);
  ["es", "ru", "uk"].forEach(code => vm.runInContext(fs.readFileSync(path.join(ROOT, "i18n", code + ".js"), "utf8"), sandbox));
  let count = 0;
  protocols.forEach(e => {
    const crit = String(e.criteria || "").trim();
    if (!crit || /^N\/A/.test(crit)) return;
    assert.ok(e.criteria_patient, e.id + " has no patient goals");
    count++;
    const goals = PR.goalLines(e.criteria_patient);
    assert.ok(goals.filter(g => !g.heading).length >= 2, e.id + " has fewer than 2 goals");
    goals.forEach(g => {
      assert.ok(!/\u2014/.test(g.text), e.id + " has an em dash");
      assert.ok(!/\b(SLR|SLS|LOB|AROM|PROM|LSI|RFD|UE|AD|ADLs?)\b/.test(g.text), e.id + " has clinician shorthand: " + g.text);
      ["es", "ru", "uk"].forEach(code => assert.ok(sandbox.PWI18N.hasText(code, g.text), code + " missing goal: " + g.text));
    });
  });
  assert.ok(count >= 70, "only " + count + " protocol phases have goals");
});

test("Every exercise has one exercise type, and every strengthening exercise has a contraction", () => {
  const TYPES = ["Passive ROM", "Assisted ROM", "Active ROM", "Stretch", "Resistance", "Balance", "Plyometric and agility", "Gait and cardio", "Vestibular", "Functional"];
  catalog.forEach(e => {
    assert.ok(TYPES.includes(e.exerciseType), e.id + " has type " + e.exerciseType);
    if (e.exerciseType === "Resistance") assert.ok(["isometric", "concentric", "eccentric"].includes(e.contraction), e.id + " has no contraction");
    if (e.contraction) assert.ok(["Resistance", "Plyometric and agility"].includes(e.exerciseType), e.id + " has a contraction but is " + e.exerciseType);
    if (e.contraction === "isometric") assert.ok(e.isometric, e.id + " isometric mismatch");
    if (e.exerciseType === "Passive ROM") assert.strictEqual(e.movementType, "PROM", e.id);
  });
});

test("Access codes go to Cloudflare KV; only the review list uses Supabase", () => {
  const C = require("../scripts/cloud-sync.js");
  assert.strictEqual(C.CONFIG.codesApi, "/api/hep");
  assert.ok(C.CODE_RE.test("PW-AB12") && C.CODE_RE.test("PW-AB12CD"));
  assert.ok(!C.CODE_RE.test("PW-AB") && !C.CODE_RE.test("ab12cd") && !C.CODE_RE.test("PW-AB12CDE"));
  assert.ok(/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(C.CONFIG.url));
  assert.ok(/^sb_publishable_/.test(C.CONFIG.key), "only the public key belongs in the repo");
  const src = fs.readFileSync(path.join(ROOT, "scripts", "cloud-sync.js"), "utf8");
  assert.ok(!/save_program|get_program/.test(src), "no Supabase calls for access codes");
  ["index.html", "patient.html"].forEach(f => {
    const html = fs.readFileSync(path.join(ROOT, f), "utf8");
    assert.ok(!/fetch\("\/api\/hep/.test(html), f + " should reach /api/hep only through scripts/cloud-sync.js");
  });
});

test("Cloudflare save: the first saver's edit token protects the code", async () => {
  const vm = require("vm");
  const load = file => {
    const code = fs.readFileSync(path.join(ROOT, "functions", "api", file), "utf8").replace(/export async function/g, "async function");
    const ctx = { Response, crypto: require("crypto").webcrypto, TextEncoder, JSON, String, Uint8Array };
    vm.createContext(ctx);
    vm.runInContext(code + "\nthis.__f = { onRequestPost: typeof onRequestPost === 'function' ? onRequestPost : null, onRequestGet: typeof onRequestGet === 'function' ? onRequestGet : null };", ctx);
    return ctx.__f;
  };
  const post = load("hep.js").onRequestPost;
  const get = load("hep/[code].js").onRequestGet;
  const store = new Map();
  const env = { HEP_KV: { get: async (k, type) => (store.has(k) ? (type === "json" ? JSON.parse(store.get(k)) : store.get(k)) : null), put: async (k, v) => { store.set(k, v); } } };
  const save = (body) => post({ request: new Request("https://x/api/hep", { method: "POST", body: JSON.stringify(body) }), env }).then(r => r.status);
  const A = "a".repeat(36), B = "b".repeat(36);
  // A code saved by the older autosave (no token) is claimed by the first save that has one.
  store.set("PW-ABC123", JSON.stringify({ exercises: [] }));
  assert.strictEqual(await save({ code: "PW-ABC123", token: A, payload: { compact: "v1" } }), 200);
  assert.strictEqual(await save({ code: "PW-ABC123", token: A, payload: { compact: "v2" } }), 200);
  assert.strictEqual(await save({ code: "PW-ABC123", token: B, payload: { compact: "hijack" } }), 409);
  assert.strictEqual(await save({ code: "PW-ABC123", payload: { compact: "no token" } }), 409);
  assert.strictEqual(await save({ code: "PW-ABC123", token: "short", payload: {} }), 400);
  const res = await get({ params: { code: "PW-ABC123" }, env });
  assert.deepStrictEqual(await res.json(), { compact: "v2" });
  assert.ok(!store.get("token:PW-ABC123").includes(A), "only the hash is stored");
  const tokenRead = await get({ params: { code: "token:PW-ABC123" }, env });
  assert.strictEqual(tokenRead.status, 400, "token keys cannot be read");
});

test("Abduction and adduction restrictions still cover horizontal abduction and adduction", () => {
  // Pull-aparts and push-ups are tagged with horizontal motions after the December 2026 audit.
  const pullApart = byId("shld-401");
  const pushUp = byId("push-ups");
  assert.ok(pullApart.motions.includes("shoulder_horizontal_abduction"));
  assert.ok(pushUp.motions.includes("shoulder_horizontal_adduction"));
  assert.strictEqual(evaluateText("No resisted shoulder abduction.", pullApart).status, "block");
  assert.strictEqual(evaluateText("No resisted horizontal adduction of the shoulder.", pushUp).status, "block");
  assert.strictEqual(evaluateText("No resisted shoulder abduction.", byId("elbow-bicep-curl-dumbbell")).status, "ok");
});

test("Free-leg standing work and partial isometrics get a caution, not a block", () => {
  const nwb = "NWB w/ crutches for 6 weeks.";
  assert.strictEqual(evaluateText(nwb, byId("standing-hamstring-curl")).status, "warn");
  assert.strictEqual(evaluateText(nwb, byId("knee-squat-01")).status, "block");
  const rcr = "No resisted elbow flex, shoulder flex, or supination horizontal adduction";
  const doorway = byId("shoulder-doorway-isometrics-25-50");
  assert.ok(doorway.isometric && doorway.motions.length > 1);
  const v = evaluateText(rcr, doorway);
  assert.strictEqual(v.status, "warn");
  assert.ok(v.reasons.some(r => /skip shoulder flexion/.test(r.why || r.text || "")), "names the direction to skip");
});

test("Retired duplicates stay in the file, hidden, and point to an active exercise", () => {
  const retired = catalog.filter(e => e.retired);
  assert.strictEqual(retired.length, 31);
  const ids = new Set(catalog.map(e => e.id));
  retired.forEach(e => {
    const keep = catalog.find(x => x.id === e.replaced_by);
    assert.ok(keep && !keep.retired, e.id + " replaced_by " + e.replaced_by);
  });
  registry.forEach(p => (p.exercise_ids || []).forEach(id => assert.ok(!catalog.find(e => e.id === id).retired, p.id + " uses retired " + id)));
});

test("Review flags: the cloud module exposes add, list, and status calls, and the SQL file defines them", () => {
  const C = require("../scripts/cloud-sync.js");
  ["addFlag", "listFlags", "setFlagStatus"].forEach(fn => assert.strictEqual(typeof C[fn], "function", fn));
  const sql = fs.readFileSync(path.join(ROOT, "docs", "supabase_review_flags.sql"), "utf8");
  ["add_review_flag", "list_review_flags", "set_review_flag_status", "enable row level security"].forEach(w => assert.ok(sql.includes(w), w));
  assert.ok(!catalog.some(e => "reviewNote" in e), "review notes live in the database, not exercises.json");
});

test("Goal lists split by line, or by sentence for a paragraph", () => {
  const PR = require("../scripts/progression.js");
  const lines = PR.goalLines("Before you start jogging:\nYou can hop.\n\nYou can squat.");
  assert.deepStrictEqual(lines.map(g => g.heading), [true, false, false]);
  const para = PR.goalLines(PR.defaultCriteria(3, "knee"));
  assert.ok(para.length >= 3 && para.every(g => !g.heading && /\.$/.test(g.text)));
  assert.deepStrictEqual(PR.goalLines("  "), []);
});

test("Round Out never suggests BPPV maneuvers unless the notes name BPPV", () => {
  const plain = PWSuggest.suggest({ catalog, program: [], text: "dizziness", focus: "vestibular", level: 1 });
  assert.ok(plain.suggestions.length >= 5);
  assert.ok(plain.suggestions.every(s => !/maneuver/i.test(s.name)));
  const bppv = PWSuggest.suggest({ catalog, program: [], text: "Right posterior canal BPPV", focus: "vestibular", level: 1 });
  assert.ok(bppv.suggestions.some(s => /maneuver/i.test(s.name)));
});

// --- Patient translations (i18n/*.js) -------------------------------------------
test("Every catalog exercise name and cue has a Spanish, Russian, and Ukrainian translation", () => {
  const vm = require("vm");
  const sandbox = { window: {}, document: { querySelector: () => null, head: { appendChild() {} } }, Promise };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "scripts", "i18n.js"), "utf8"), sandbox);
  ["es", "ru", "uk"].forEach(code => {
    vm.runInContext(fs.readFileSync(path.join(ROOT, "i18n", code + ".js"), "utf8"), sandbox);
    const I = sandbox.PWI18N;
    assert.ok(I.isLoaded(code), code + " did not register");
    const missing = [];
    catalog.forEach(ex => {
      if (!I.hasText(code, ex.name)) missing.push(ex.name);
      (ex.cues || []).forEach(cue => { if (!I.hasText(code, cue)) missing.push(cue); });
    });
    assert.deepStrictEqual(missing.slice(0, 5), [], code + ": " + missing.length + " untranslated");
    Object.keys(I.EN_UI).forEach(key => assert.ok(I.ui(code, key) !== key, code + " missing ui " + key));
    assert.notStrictEqual(I.freq(code, "Daily (7x/wk)"), "Daily (7x/wk)");
    assert.notStrictEqual(I.text(code, "Perform daily within comfortable tolerance."), "Perform daily within comfortable tolerance.");
  });
});

Promise.all(pending).then(() => {
let failed = 0;
results.forEach(r => {
  console.log((r.ok ? "PASS " : "FAIL ") + r.name);
  if (!r.ok) { failed++; console.log("     " + (r.err && r.err.message)); }
});
console.log(`\n${results.length - failed}/${results.length} engine tests passed`);

if (process.argv.includes("--browser")) {
  const { execFileSync } = require("child_process");
  try { execFileSync(process.execPath, [path.join(__dirname, "browser.js")], { stdio: "inherit" }); }
  catch (err) { failed++; }
}
process.exit(failed ? 1 : 0);
});
