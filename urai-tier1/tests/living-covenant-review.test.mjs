import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const app = readFileSync(new URL('../src/app/layout.tsx', import.meta.url), 'utf8')
const panel = readFileSync(new URL('../src/app/LivingCovenantReviewPanel.tsx', import.meta.url), 'utf8')

test('review values panel is gated behind BOTH preview and a second opt-in flag', () => {
  assert.match(app, /const livingCovenantReviewEnabled = previewMode && process\.env\.NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED === 'true'/)
  assert.match(app, /livingCovenantReviewEnabled \? <LivingCovenantReviewPanel \/> : null/)
  assert.match(app, /const previewMode = process\.env\.NEXT_PUBLIC_URAI_PREVIEW_MODE === 'true'/)
})

test('the panel uses a collapsed disclosure, accessible labels, safe controls and no private writes', () => {
  assert.match(panel, /<details>/)
  assert.match(panel, /<summary/)
  assert.match(panel, /minHeight: '48px'/)
  assert.match(panel, /aria-label="Your choices"/)
  assert.match(panel, /href="\/passport"/)
  assert.match(panel, /href="\/"/)
  assert.doesNotMatch(panel, /localStorage|sessionStorage|fetch\(|\.setItem\(|firebase|\buseEffect\b|autoplay|AudioContext/)
  assert.match(panel, /2026-11-28-review-1/)
})
