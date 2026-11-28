import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const app = readFileSync(new URL('../src/app/layout.tsx', import.meta.url), 'utf8')
const route = readFileSync(new URL('../src/app/review/living-covenant/route.ts', import.meta.url), 'utf8')
const copy = JSON.parse(readFileSync(new URL('../src/app/livingCovenantReviewCopy.json', import.meta.url), 'utf8'))

test('standalone review Route Handler is fail-closed for BOTH preview flags', () => {
  assert.match(route, /export async function GET/)
  assert.match(route, /NEXT_PUBLIC_URAI_PREVIEW_MODE === 'true'/)
  assert.match(route, /NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED === 'true'/)
  assert.match(route, /!enabled \|\| !allowedContent/)
  assert.match(route, /status: 404/)
  assert.match(route, /status: 200/)
  assert.match(route, /dynamic = 'force-dynamic'/)
})

test('global Genesis layout never mounts the Covenant preview or edits other realms', () => {
  assert.doesNotMatch(app, /LivingCovenantReviewPanel|livingCovenantReviewEnabled|livingCovenantReviewCopy/)
  assert.match(app, /<WorldRuntimeBoundary>/)
  assert.doesNotMatch(route, /<WorldRuntimeBoundary>|PassiveSignalRuntime|AdamPresenceRuntime|WorldStateProvider|from ['\"]firebase|httpsCallable|onSnapshot/i)
})

test('draft copy is pinned, English-only, and never publication-admitted', () => {
  assert.equal(copy.version, '2026-11-28-review-1')
  assert.equal(copy.locale, 'en')
  assert.equal(copy.reviewState, 'draft')
  assert.equal(copy.published, false)
  assert.equal(copy.source.repository, 'LifeLoggerAI/urai-content')
  assert.equal(copy.source.path, 'src/editorial/livingCovenant.ts')
  assert.match(copy.source.commit, /^[0-9a-f]{40}$/)
  assert.equal(copy.paragraphs.length, 3)
  assert.deepEqual(copy.actions.map(action => [action.id, action.href]), [['privacy', '/passport'], ['return', '/']])
})

test('HTML is escaped, semantic, accessible and never autoplays', () => {
  assert.match(route, /import reviewCopy from '\.\.\/\.\.\/livingCovenantReviewCopy\.json'/)
  assert.match(route, /function escapeHtml/)
  assert.match(route, /filter\(\(action\) => action\.href === '\/passport' \|\| action\.href === '\/'\)/)
  assert.match(route, /<html lang="en" dir="ltr">/)
  assert.match(route, /<main id="main"/)
  assert.match(route, /<h1>/)
  assert.match(route, /aria-label="Your choices"/)
  assert.match(route, /min-height:48px/)
  assert.match(route, /prefers-reduced-motion/)
  assert.doesNotMatch(route, /localStorage|sessionStorage|fetch\(|\.setItem\(|httpsCallable|onSnapshot|new Audio|autoplay/)
})

test('response has strict content, robots, privacy and resource policies', () => {
  assert.match(route, /'Cache-Control': 'private, no-store, max-age=0'/)
  assert.match(route, /'X-Robots-Tag': 'noindex, nofollow, noarchive'/)
  assert.match(route, /'X-Frame-Options': 'DENY'/)
  assert.match(route, /'Permissions-Policy': 'camera=\(\), microphone=\(\), geolocation=\(\), payment=\(\)'/)
  assert.match(route, /script-src 'none'/)
  assert.match(route, /default-src 'none'/)
  assert.match(route, /form-action 'none'/)
})
