/**
 * Private-site gate (temporary until launch).
 *
 * When SITE_PASS_SHA is set on the Vercel project (hex SHA-256 of the access
 * password), every request to every path must carry HTTP Basic credentials
 * whose password matches. The password itself is never stored in the repo.
 *
 * To open the site again: remove SITE_PASS_SHA from the project and redeploy.
 */
export const config = { matcher: "/(.*)" };

const GATE_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex,nofollow" /><title>Private · Mikhail Pritsker</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f1e7;color:#1c2321;
    font-family:ui-serif,Georgia,serif;text-align:center;padding:2rem}
  .k{font:600 .72rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#9a7433}
  h1{font-size:2.2rem;font-weight:500;margin:1rem 0 .6rem;letter-spacing:-.02em}
  p{font:400 1rem/1.6 ui-sans-serif,system-ui,sans-serif;color:#4b5350;max-width:26rem;margin:0 auto}
</style></head>
<body><main><div class="k">Mikhail Pritsker · Strategic Counsel</div>
<h1>Private preview</h1>
<p>This site is not public yet. To view it, open the link and enter the access password, or ask Mikhail directly.</p>
</main></body></html>`;

function gate(): Response {
  return new Response(GATE_HTML, {
    status: 401,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "WWW-Authenticate": 'Basic realm="Mikhail Pritsker - private site", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default async function middleware(request: Request): Promise<Response | undefined> {
  const expected = (process.env.SITE_PASS_SHA || "").trim().toLowerCase();
  if (!expected) return undefined; // gate disabled

  const header = request.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const password = decoded.slice(decoded.indexOf(":") + 1);
      if (safeEqual(await sha256Hex(password), expected)) return undefined;
    } catch {
      /* fall through to the gate */
    }
  }
  return gate();
}
