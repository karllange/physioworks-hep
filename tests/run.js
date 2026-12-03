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
  const ex = catalog.find(e => e.name.toLowerCase() === name.toLowerCase());
  if (!ex) throw new Error("catalog missing " + name);
  return ex;
};
const evaluateText = (text, ex, side) => {
  const a = H.analyzeProtocolText(text);
  return H.evaluateExercise(ex, a.rules, { surgicalSide: a.side, surgicalJoint: a.surgery && a.surgery.joint }, side);
};

const results = [];
function test(name, fn) {
  try { fn(); results.push({ name, ok: true }); }
  catch (err) { results.push({ name, ok: false, err }); }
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
  assert.strictEqual(evaluateText(text, byName("Supine Passive External Rotation")).status, "ok");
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
  assert.strictEqual(evaluateText("Avoid standing and walking for a prolonged period.", byName("Standing Heel Raise (Double to Single Leg)")).status, "warn");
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
    assert.ok(Array.isArray(e.joints) && e.joints.length, e.id + " joints");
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

test("Round Out: banded and weighted work is never treated as early phase", () => {
  catalog.filter(ex => /\b(band|dumbbell|weighted|cable)\b/i.test(ex.name) && !ex.isometric)
    .forEach(ex => assert.ok(PWSuggest.exerciseLevel(ex) >= 2, ex.name));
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
