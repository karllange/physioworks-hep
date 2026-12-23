/*
 * Online storage for the builder and patient page.
 *
 * Access codes (PW-XXXXXX) live in Cloudflare KV behind this site's own /api/hep endpoint
 * (functions/api, Cloudflare Pages). A code is saved when the clinician prints the handout or
 * opens Patient view, after the safety check. What is saved is the compact share payload, the
 * same scrubbed text the share link and QR already carry (exercise ids, doses, edited
 * instructions, phase, goals, scrubbed notes). No patient fields. A per-code edit token, kept on
 * the computer that made the code, stops anyone else from overwriting it.
 *
 * The review list (Flag for review) stays in Supabase (docs/supabase_review_flags.sql). The
 * publishable key is meant to be public: it can only call the review list functions.
 *
 * Works in the browser (window.PWCloud) and in Node (module.exports) for tests.
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PWCloud = api;
})(typeof window !== "undefined" ? window : this, function (root) {
  var CONFIG = {
    codesApi: "/api/hep",
    url: "https://tqxlzokoraybawwkstyy.supabase.co",
    key: "sb_publishable_DrAYfDoW8mop-G8Mzgs51w_QBE9wjjc"
  };
  var TIMEOUT_MS = 8000;
  var CODE_RE = /^PW-[A-Z0-9]{4,6}$/;

  // Off on a local test server (localhost, file:) so automated tests never write to live data.
  // A developer can turn it on there with localStorage PW_CLOUD_DEV = "1".
  function isLocal() {
    var loc = root && root.location;
    if (!loc) return false;
    return loc.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(loc.hostname || "");
  }

  function allowedHere() {
    if (typeof fetch !== "function") return false;
    if (isLocal()) {
      try { return !!(root.localStorage && root.localStorage.getItem("PW_CLOUD_DEV") === "1"); } catch (e) { return false; }
    }
    return true;
  }

  // Review list (Supabase).
  function enabled() {
    return !!(CONFIG.url && CONFIG.key) && allowedHere();
  }

  // Access codes (Cloudflare KV).
  function codesEnabled() {
    return !!CONFIG.codesApi && allowedHere();
  }

  function withTimeout(promise, ctrl) {
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;
    return promise.then(function (v) { if (timer) clearTimeout(timer); return v; }, function (e) { if (timer) clearTimeout(timer); throw e; });
  }

  function rpc(name, body) {
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    return withTimeout(fetch(CONFIG.url.replace(/\/$/, "") + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CONFIG.key },
      body: JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined
    }), ctrl).then(function (res) {
      if (!res.ok) return res.text().then(function (t) { throw new Error("cloud " + res.status + ": " + t.slice(0, 200)); });
      return res.json();
    });
  }

  // Random secret per code, kept on the device that made it. Only that device can update the saved copy.
  function editToken(code) {
    var key = "PW_CLOUD_TOKEN_" + code;
    var store = root && root.localStorage;
    var t = store ? store.getItem(key) : "";
    if (t) return t;
    var bytes = new Uint8Array(18);
    if (root && root.crypto && root.crypto.getRandomValues) root.crypto.getRandomValues(bytes);
    else for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    t = Array.prototype.map.call(bytes, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    if (store) { try { store.setItem(key, t); } catch (e) { /* private mode */ } }
    return t;
  }

  // Resolves "saved", "taken" (another device owns this code), or "off". Rejects on network errors.
  function save(code, compact) {
    code = String(code || "").toUpperCase();
    if (!codesEnabled() || !CODE_RE.test(code) || !compact) return Promise.resolve("off");
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    return withTimeout(fetch(CONFIG.codesApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code, token: editToken(code), payload: { compact: String(compact) } }),
      signal: ctrl ? ctrl.signal : undefined
    }), ctrl).then(function (res) {
      if (res.status === 409) return "taken";
      if (!res.ok) throw new Error("codes " + res.status);
      return "saved";
    });
  }

  // Resolves { compact } (saved by this version), { program } (an older full program saved by
  // autosave), or null when the code is not saved online. Rejects on network errors.
  function load(code) {
    code = String(code || "").toUpperCase();
    if (!codesEnabled() || !CODE_RE.test(code)) return Promise.resolve(null);
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    return withTimeout(fetch(CONFIG.codesApi + "/" + encodeURIComponent(code), { signal: ctrl ? ctrl.signal : undefined }), ctrl)
      .then(function (res) {
        if (res.status === 404) return null;
        if (!res.ok) throw new Error("codes " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") return null;
        if (typeof data.compact === "string" && data.compact) return { compact: data.compact };
        if (Array.isArray(data.exercises)) return { program: data };
        return null;
      });
  }

  // --- Review flags (docs/supabase_review_flags.sql): clinician notes about exercises, never patients ---
  function addFlag(flag) {
    if (!enabled()) return Promise.reject(new Error("offline"));
    return rpc("add_review_flag", {
      p_exercise_id: flag.exerciseId || "", p_exercise_name: flag.exerciseName || "",
      p_note: String(flag.note || "").slice(0, 2000), p_reporter: String(flag.reporter || "").slice(0, 60)
    });
  }

  function listFlags(includeDone) {
    if (!enabled()) return Promise.reject(new Error("offline"));
    return rpc("list_review_flags", { p_include_done: !!includeDone }).then(function (rows) { return Array.isArray(rows) ? rows : []; });
  }

  function setFlagStatus(id, status) {
    if (!enabled()) return Promise.reject(new Error("offline"));
    return rpc("set_review_flag_status", { p_id: Number(id), p_status: status === "done" ? "done" : "open" });
  }

  return { save: save, load: load, enabled: enabled, codesEnabled: codesEnabled, addFlag: addFlag, listFlags: listFlags, setFlagStatus: setFlagStatus, CONFIG: CONFIG, CODE_RE: CODE_RE };
});
