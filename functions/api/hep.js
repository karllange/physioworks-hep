const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const TTL_SECONDS = 15552000; // 180 days

// The first computer to save a code sends a random edit token; only its SHA-256 hash is kept.
// Later saves of that code must send the same token, so nobody else can overwrite a patient's program.
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const rawCode = String(body.code || "").trim().toUpperCase();
    if (!/^PW-?[A-Z0-9]{4,6}$/.test(rawCode)) {
      return Response.json({ error: "Invalid code format" }, { status: 400, headers: CORS_HEADERS });
    }
    const payload = JSON.stringify(body.payload ?? {});
    if (payload.length > 100000) {
      return Response.json({ error: "Payload too large" }, { status: 413, headers: CORS_HEADERS });
    }
    if (!env.HEP_KV) {
      return Response.json({ error: "HEP_KV binding not configured" }, { status: 500, headers: CORS_HEADERS });
    }
    const token = typeof body.token === "string" ? body.token : "";
    if (token && (token.length < 16 || token.length > 128)) {
      return Response.json({ error: "Invalid edit token" }, { status: 400, headers: CORS_HEADERS });
    }
    const tokenKey = "token:" + rawCode;
    const storedHash = await env.HEP_KV.get(tokenKey);
    const tokenHash = token ? await sha256Hex(token) : "";
    if (storedHash && tokenHash !== storedHash) {
      return Response.json({ error: "Code in use" }, { status: 409, headers: CORS_HEADERS });
    }
    if (tokenHash) await env.HEP_KV.put(tokenKey, tokenHash, { expirationTtl: TTL_SECONDS });
    await env.HEP_KV.put(rawCode, payload, { expirationTtl: TTL_SECONDS });
    return Response.json({ ok: true, code: rawCode }, { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    return Response.json({ error: "Bad request" }, { status: 400, headers: CORS_HEADERS });
  }
}
