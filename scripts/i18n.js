/*
 * Patient-facing translations (patient view and printed handout).
 *
 * Language packs live in i18n/<code>.js and load on demand. Each pack registers
 *   ui:   interface strings by key (see EN_UI below)
 *   text: English exercise names, cues, and directive texts -> translation
 *   freq: English dose frequency strings -> translation
 * Anything a pack does not cover falls back to English, so a renamed exercise or
 * free text a therapist typed is shown as written rather than mistranslated.
 *
 * The packs were drafted with AI assistance. Have a fluent clinician review a
 * language before relying on it with patients.
 */
(function (root) {
  var EN_UI = {
    langName: "English",
    language: "Language",
    accessCode: "Access Code",
    enterTitle: "Your home exercise program",
    enterHelp: "Scan the QR code on your exercise handout with your phone camera the first time. After that, the access code opens your program on this phone.",
    view: "View",
    enterFooter: "Questions about an exercise? Ask your physical therapist at your next visit.",
    yourProgram: "Your Program",
    todaysProgress: "Today's Progress",
    completed: "{done} / {total} completed",
    sessionComplete: "Session Complete",
    fromTherapist: "From Your Therapist",
    questionsTitle: "Questions about your exercises?",
    callClinic: "Call the {clinic} Clinic at {phone}",
    call: "Call",
    precautions: "Precautions & Care Instructions",
    done: "Done",
    markDone: "Mark {name} done",
    sets: "Sets",
    reps: "Reps",
    hold: "Hold",
    howOften: "How often",
    howTo: "How to do it",
    illustration: "{name} illustration",
    footerNote: "Your physical therapist chose these exercises and doses for you. Bring questions to your next visit.",
    brandLine: "PhysioWorks Physical Therapy",
    clinicName: "{clinic} Clinic",
    physicalTherapy: "Physical Therapy",
    defaultTitle: "Home Rehabilitation Routine",
    defaultNotes: "Perform daily within comfortable tolerance.",
    notFound: "Code {code} is not saved on this phone yet. Scan the QR code on your handout, or open the link your therapist sent you. After that, the code works on this phone.",
    aiNotice: "This translation was made with AI assistance. If anything is unclear, ask your physical therapist.",
    asWritten: "Your therapist's own notes are shown as written.",
    side_Left: "Left",
    side_Right: "Right",
    side_Bilateral: "Both sides",
    side_Unilateral: "One side",
    yourPhase: "Your phase",
    phaseN: "Phase {n}",
    nextStepTitle: "To move to Phase {n}:",
    finalStepTitle: "To finish and keep it up:",
    goalsTitle: "Your goals to reach Phase {n}",
    finalGoalsTitle: "Your goals to finish strong",
    goalsNote: "Your therapist checks these with you at your visits.",
    allDoneTitle: "All done for today!",
    streakDays: "Nice work. That makes {n} days in a row.",
    streakFirst: "Nice work. Come back tomorrow to start a streak.",
    thisWeek: "This week",
    comebackTitle: "Your COMEBACK phase",
    stageOf: "Phase {n} of 7",
    learnStages: "Learn what COMEBACK means",
    comebackIntro: "COMEBACK is the plan your therapist uses to guide your recovery. Its 7 phases each build on the one before, and you move on when you meet a phase's goals, not just when time passes. The last letter, K, is for Keep it up: what you do after therapy ends.",
    youAreHere: "You are here",
    keepName: "Keep it up",
    keepDesc: "When you finish therapy, whatever phase you reach, your home program becomes your routine. Keep moving and keep doing your exercises so your progress lasts.",
    phaseDesc1: "Let the area settle and heal. Gentle motion, managing pain and swelling, and protecting the injury or repair.",
    phaseDesc2: "Start asking the area to do a little more. Light strengthening and getting your motion back while healing continues.",
    phaseDesc3: "Get back to moving normally. Full motion, good control, and everyday tasks like stairs, squatting, and walking without a limp.",
    phaseDesc4: "Build real strength. Harder exercises with more weight, added step by step so your body is ready for more.",
    phaseDesc5: "Add speed and spring. Hopping, jumping, and jogging start here once your strength is ready.",
    phaseDesc6: "Learn to slow down, stop, and change direction with control, the way your sport or job asks you to.",
    phaseDesc7: "Get ready for full activity. Sport or job training and testing before you return all the way.",
    notFoundOnline: "No program was found for {code}. Check the code on your handout, or scan its QR code.",
    cloudOffline: "Could not look up {code}. Check your internet connection and try again, or scan the QR code on your handout.",
    phaseName1: "Calm and protect",
    phaseName2: "Open up loading",
    phaseName3: "Move well",
    phaseName4: "Expand the load",
    phaseName5: "Bound",
    phaseName6: "Agility and deceleration",
    phaseName7: "Compete",
    editedNote: "Your therapist wrote these instructions for you.",
    setupCue: "Set up for {name} in a comfortable position",
    homeExerciseProgram: "Home Exercise Program",
    scanText: "Scan the code or enter it at the patient page to see your program on your phone.",
    questionsCall: "Questions? Call {phone}",
    freqDaily: "Daily",
    freqTimesDay: "{n} times a day",
    freqOnceDay: "Once a day",
    freqTimesWeek: "{n} times a week",
    unitSec: "s",
    unitMin: "min"
  };

  var LANGS = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" }
  ];

  var packs = { en: { ui: EN_UI, text: {}, freq: {} } };
  var loading = {};

  function normCode(code) {
    var c = String(code || "").toLowerCase().slice(0, 2);
    return LANGS.some(function (l) { return l.code === c; }) ? c : "en";
  }

  function scriptBase() {
    var tag = document.querySelector('script[src*="scripts/i18n.js"]');
    var src = tag ? tag.getAttribute("src") : "./scripts/i18n.js";
    return src.replace(/scripts\/i18n\.js.*$/, "");
  }

  function load(code) {
    var c = normCode(code);
    if (packs[c]) return Promise.resolve(c);
    if (loading[c]) return loading[c];
    loading[c] = new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = scriptBase() + "i18n/" + c + ".js";
      s.onload = function () { resolve(packs[c] ? c : "en"); };
      s.onerror = function () { delete loading[c]; resolve("en"); };
      document.head.appendChild(s);
    });
    return loading[c];
  }

  function register(code, pack) {
    packs[normCode(code)] = { ui: pack.ui || {}, text: pack.text || {}, freq: pack.freq || {} };
  }

  function fill(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }

  function pack(code) { return packs[normCode(code)] || packs.en; }

  function ui(code, key, vars) {
    var p = pack(code);
    var s = p.ui[key] != null ? p.ui[key] : EN_UI[key];
    return fill(s != null ? s : key, vars);
  }

  // Exercise names, cues, and directive texts. Unknown text stays in English.
  function text(code, english) {
    var src = String(english || "").trim();
    if (!src || normCode(code) === "en") return src;
    var p = pack(code);
    if (p.text[src]) return p.text[src];
    var bare = src.replace(/[.\s]+$/, "");
    if (p.text[bare]) return p.text[bare];
    var setup = bare.match(/^Set up for (.+) in a comfortable position$/);
    if (setup) return ui(code, "setupCue", { name: text(code, setup[1]) });
    return src;
  }

  function hasText(code, english) {
    var src = String(english || "").trim();
    if (normCode(code) === "en") return true;
    var p = pack(code);
    return !!(p.text[src] || p.text[src.replace(/[.\s]+$/, "")] || /^Set up for .+ in a comfortable position\.?$/.test(src));
  }

  function freq(code, english) {
    var src = String(english || "").trim();
    if (!src || normCode(code) === "en") return src;
    var p = pack(code);
    if (p.freq[src]) return p.freq[src];
    if (/^daily(\s*\(7x\/wk\))?$/i.test(src)) return ui(code, "freqDaily");
    var day = src.match(/^(\d+(?:-\d+)?)\s*x\s*(?:\/\s*day|daily|a day|per day)$/i);
    if (day) return day[1] === "1" ? ui(code, "freqOnceDay") : ui(code, "freqTimesDay", { n: day[1].replace("-", "–") });
    var week = src.match(/^(\d+(?:-\d+)?)\s*x\s*(?:\/\s*(?:wk|week)|weekly|a week|per week)$/i);
    if (week) return ui(code, "freqTimesWeek", { n: week[1].replace("-", "–") });
    return src;
  }

  function side(code, value) {
    var key = "side_" + String(value || "Bilateral");
    return EN_UI[key] ? ui(code, key) : String(value || "");
  }

  // "30s" -> "30 s", "3 min" -> "3 мин"
  function hold(code, value) {
    var src = String(value || "").trim();
    if (!src || normCode(code) === "en") return src;
    return src
      .replace(/(\d)\s*s(ec(onds?)?)?\b/gi, function (m, d) { return d + " " + ui(code, "unitSec"); })
      .replace(/(\d)\s*min(utes?)?\b/gi, function (m, d) { return d + " " + ui(code, "unitMin"); });
  }

  root.PWI18N = {
    LANGS: LANGS,
    EN_UI: EN_UI,
    normCode: normCode,
    load: load,
    register: register,
    ui: ui,
    text: text,
    hasText: hasText,
    freq: freq,
    side: side,
    hold: hold,
    isLoaded: function (code) { return !!packs[normCode(code)]; }
  };
})(window);
