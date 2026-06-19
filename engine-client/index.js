// engine-client — the BLACK-BOX boundary to the proprietary PMW engine.
// =====================================================================
// The real reconstruction/wrapping engine lives in the PRIVATE `pmw-engine`
// repo. Interns NEVER receive its source. This client is the only thing the
// intern workspace is allowed to import. In production it calls a hosted,
// token-scoped API; in this offline showcase it falls back to a clearly
// labelled MOCK so the demo runs with no secrets present.
//
// See ../SHARING_AND_SECURITY.md for why this split is the real protection.

const ENGINE_API =
  (typeof window !== "undefined" && window.PMW_ENGINE_API) || null;
const ENGINE_TOKEN =
  (typeof window !== "undefined" && window.PMW_ENGINE_TOKEN) || null;

/**
 * Wrap a reconstruction (.ply + experience config) into a .PMW manifest.
 * Real engine: POST {plyUrl, experience} -> signed .PMW manifest + CDN URL.
 * Mock: synthesises an equivalent manifest locally. No proprietary code here.
 */
export async function wrapAsPMW(experience) {
  if (ENGINE_API && ENGINE_TOKEN) {
    const res = await fetch(`${ENGINE_API}/v1/wrap`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ENGINE_TOKEN}`,
      },
      body: JSON.stringify(experience),
    });
    if (!res.ok) throw new Error(`engine /wrap failed: ${res.status}`);
    return res.json();
  }
  return mockWrap(experience);
}

/** MOCK ONLY — stands in for the private engine in the offline showcase. */
function mockWrap(experience) {
  const stamp = "2026-06-19T00:00:00Z"; // fixed for reproducible demos
  const manifest = {
    pmwVersion: "1.0",
    kind: "PMW",
    generatedBy: "engine-client MOCK (no proprietary engine present)",
    generatedAt: stamp,
    title: experience.title || "Untitled World",
    source: { ply: experience.plyUrl, points: experience.pointCount || null },
    theme: experience.theme || {},
    hotspots: experience.hotspots || [],
    story: experience.story || [],
    audio: experience.audio || {},
    publish: { bar: experience.bar || "SCH", status: "draft" },
  };
  // A .PMW is just a signed, versioned bundle around the .ply + experience.
  return Promise.resolve({
    manifest,
    pmwBlob: new Blob([JSON.stringify(manifest, null, 2)], {
      type: "application/json",
    }),
    note: "MOCK manifest. In production the engine returns a signed bundle + CDN URL.",
  });
}

/** Health/info — lets the UI show whether it is on the real engine or the mock. */
export function engineMode() {
  return ENGINE_API && ENGINE_TOKEN ? "live-api" : "mock";
}
