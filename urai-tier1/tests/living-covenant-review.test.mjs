import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const app = readFileSync(new URL('../src/app/layout.tsx', import.meta.url), 'utf8')
const panel = readFileSync(new URL('../src/app/LivingCovenantReviewPanel.tsx', import.meta.url), 'utf8')
const copy = JSON.parse(readFileSync(new URL('../src/app/livingCovenantReviewCopy.json', import.meta.url), 'utf8'))

test('review values panel is gated behind BOTH preview and explicit opt-in', () => {
  assert.match(app, /const livingCovenantReviewEnabled = previewMode && process\.env\.NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED === 'true'/)
  assert.match(app, /livingCovenantReviewEnabled \? <LivingCovenantReviewPanel \/> : null/)
  assert.match(app, /const previewMode = process\.env\.NEXT_PUBLIC_URAI_PREVIEW_MODE === 'true'/)
})

test('the review copy is version-pinned, English-only, non-published, and preserves agency', () => {
  assert.equal(copy.version, '2026-11-28-review-1')
  assert.equal(copy.locale, 'en')
  assert.equal(copy.reviewState, 'draft')
  assert.equal(copy.published, false)
  assert.equal(copy.source.repository, 'LifeLoggerAI/urai-content')
  assert.equal(copy.source.path, 'src/editorial/livingCovenant.ts')
  assert.match(copy.source.commit, /^[0-9a-f]{40}$/)
  assert.equal(copy.paragraphs.length, 3)
  assert.equal(copy.actions.length, 2)
  assert.match(copy.summary, /Your choices remain yours/)
  assert.deepEqual(copy.actions.map(action => [action.id, action.href]), [['privacy', '/passport'], ['return', '/']])
})

test('visible text is rendered from a single local copy rather than separate JSX prose', () => {
  assert.match(panel, /import reviewCopy from '\.\/livingCovenantReviewCopy\.json'/)
  for (const binding of ['title', 'heading', 'summary', 'paragraphs', 'actions']) {
    assert.match(panel, new RegExp('reviewCopy\\.' + binding))
  }
  assert.doesNotMatch(panel, /A light in the darkness|Your life matters\. Your memories/)
})

test('panel stays non-autoplay, non-persistent and keyboard accessible', () => {
  assert.match(panel, /<details\b/)
  assert.match(panel, /<summary/)
  assert.match(panel, /minHeight: '48px'/)
  assert.match(panel, /aria-label="Your choices"/)
  assert.match(panel, /if \(event\.key === 'Escape'\)/)
  assert.match(panel, /event\.currentTarget\.open = false/)
  assert.match(panel, /href={action\.href}/)
  assert.doesNotMatch(panel, /localStorage|sessionStorage|fetch\(|\.setItem\(|firebase|\buseEffect\b|autoplay|AudioContext/)
})
