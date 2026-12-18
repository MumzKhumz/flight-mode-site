// Short link to the Hank Fire demo. Served as a tiny page (rather than an edge redirect) so Vercel Web Analytics
// can count each visit to /hankfire before sending the visitor on to the demo canvas.
export const dynamic = "force-static";

const DEMO_URL = "https://claude.ai/artifact/7d3BFTACbWMQUUutXwfQP7#play-Main";

const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>Hank Fire demo — Flight Mode Studio</title>
<noscript><meta http-equiv="refresh" content="0; url=${DEMO_URL}"></noscript>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a0a0a;color:#f0ead6;font-family:system-ui,sans-serif}a{color:#c84b1a}</style>
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head><body>
<p>Opening the Hank Fire demo… <a href="${DEMO_URL}">Continue</a></p>
<script>setTimeout(function () { window.location.replace(${JSON.stringify(DEMO_URL)}); }, 1200);</script>
</body></html>`;

export function GET() {
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
