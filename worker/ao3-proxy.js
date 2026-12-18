// Optional: your own tiny AO3 proxy on Cloudflare Workers (free plan is plenty).
//
// 1. Go to dash.cloudflare.com -> Workers & Pages -> Create -> Worker, paste this in, Deploy.
// 2. Copy the worker's URL (like https://ao3-proxy.yourname.workers.dev/)
// 3. Paste it into CUSTOM_PROXY at the top of core.js, e.g.
//        var CUSTOM_PROXY = "https://ao3-proxy.yourname.workers.dev/";
//
// It only ever fetches archiveofourown.org pages, and only answers requests
// coming from your own site (set ALLOWED_ORIGIN below).

const ALLOWED_ORIGIN = "https://YOUR-USERNAME.github.io"; // no trailing slash. Use "*" while testing.

export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const target = new URL(request.url).searchParams.get("url") || "";
    if (!/^https:\/\/(www\.)?archiveofourown\.(org|net|gay)\/works\/\d+/.test(target)) {
      return new Response("Only AO3 work links are allowed.", { status: 400, headers: cors });
    }

    const upstream = await fetch(target, {
      headers: { "User-Agent": "Mozilla/5.0 (personal reader)", "Accept": "text/html" },
      cf: { cacheTtl: 300, cacheEverything: true }, // 5 min cache = fewer AO3 hits
    });
    const headers = new Headers(cors);
    headers.set("Content-Type", upstream.headers.get("Content-Type") || "text/html; charset=utf-8");
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
