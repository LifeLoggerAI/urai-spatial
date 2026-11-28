import reviewCopy from '../../livingCovenantReviewCopy.json'

/**
 * Standalone editorial review endpoint. Next.js Route Handlers do not mount
 * app/layout.tsx or its Firebase, passive-signal and AI/agent client layers.
 * No production authorization follows from these review-only flags.
 */
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const securityHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
} as const

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const values: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }
    return values[char] ?? char
  })
}

function renderReviewHtml(): string {
  const paragraphs = reviewCopy.paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('\n')

  const links = reviewCopy.actions
    .filter((action) => action.href === '/passport' || action.href === '/')
    .map((action) => `<a href="${escapeHtml(action.href)}">${escapeHtml(action.label)}</a>`)
    .join('\n')

  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="color-scheme" content="dark">
<title>${escapeHtml(reviewCopy.heading)} - URAI Genesis review only</title>
<style>
:root{color-scheme:dark;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*,*::before,*::after{box-sizing:border-box}
html{background:#07101a}
body{margin:0;background:#07101a;color:#f5f9ff;min-height:100vh;overflow-x:hidden}
main{max-width:760px;margin:0 auto;padding:calc(28px + env(safe-area-inset-top,0px)) max(20px,env(safe-area-inset-right,0px)) calc(48px + env(safe-area-inset-bottom,0px));font-size:18px;line-height:1.75;overflow-wrap:anywhere}
h1{font-size:clamp(28px,6vw,42px);line-height:1.2}
p{margin:1rem 0}
.status{font-size:14px;font-weight:700;letter-spacing:.04em;color:#a7f0fa}
nav{display:flex;flex-wrap:wrap;gap:14px;margin-top:22px}
nav a{display:inline-flex;align-items:center;min-height:48px;padding:8px 3px;color:#a7f0fa;font-weight:600;text-decoration:underline;text-underline-offset:4px}
a:focus-visible{outline:3px solid #f5f9ff;outline-offset:4px}
.note{color:#c0cee0;font-size:14px;margin-top:26px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<main id="main" data-review-only="true">
<p class="status">REVIEW PREVIEW - NOT PRODUCTION CERTIFIED</p>
<h1>${escapeHtml(reviewCopy.heading)}</h1>
<p><strong>${escapeHtml(reviewCopy.summary)}</strong></p>
${paragraphs}
<nav aria-label="Your choices">${links}</nav>
<p class="note">Optional English-only editorial draft. Use your browser Back button to return to the previous world. No sign-in, personal memories, sound or model generation is needed here.</p>
</main>
</body>
</html>`
}

export async function GET(): Promise<Response> {
  const enabled = process.env.NEXT_PUBLIC_URAI_PREVIEW_MODE === 'true'
    && process.env.NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED === 'true'
  const allowedContent = reviewCopy.reviewState === 'draft'
    && reviewCopy.published === false
    && reviewCopy.locale === 'en'

  if (!enabled || !allowedContent) {
    return new Response('Not Found', {
      status: 404,
      headers: { ...securityHeaders, 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  return new Response(renderReviewHtml(), {
    status: 200,
    headers: { ...securityHeaders, 'Content-Type': 'text/html; charset=utf-8' },
  })
}
