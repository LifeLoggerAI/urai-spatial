import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const app = readFileSync(new URL('../src/app/layout.tsx', import.meta.url), 'utf8')
const page = readFileSync(new URL('../src/app/review/living-covenant/page.tsx', import.meta.url), 'utf8')
const copy = JSON.parse(readFileSync(new URL('../src/app/livingCovenantReviewCopy.json', import.meta.url), 'utf8'))

test('review page rejects direct access unless BOTH environment flags are enabled', () => {
  assert.match(page, /NEXT_PUBLIC_URAI_PREVIEW_MODE === 'true'/)
  assert.match(page, /NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED === 'true'/)
  assert.match(page, /if \(!reviewEnabled\) notFound\(\)/)
  assert.match(page, /robots: \{ index: false, follow: false \}/)
})

test('global Genesis layout has no review overlay blocking world controls', () => {
  assert.doesNotMatch(app, /LivingCovenantReviewPanel|livingCovenantReviewEnabled/)
  assert.match(app, /<WorldRuntimeBoundary>/)
})

test('review copy is pinned, English-only, nonpublished, and preserves agency', () => {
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

test('accessible page renders only from pinned copy with 48px links and text', () => {
  assert.match(page, /import reviewCopy from '\.\.\/\.\.\/livingCovenantReviewCopy\.json'/)
  for (const binding of ['heading', 'summary', 'paragraphs', 'actions']) {
    assert.match(page, new RegExp('reviewCopy\\.' + binding))
  }
  assert.doesNotMatch(page, /Your life matters\. Your memories/)
  assert.match(page, /<main/)
  assert.match(page, /<h1/)
  assert.match(page, /aria-label="Your choices"/)
  assert.match(page, /minHeight: '48px'/)
  assert.match(page, /overflowY: 'auto'/)
  assert.match(page, /lang="en"/)
  assert.match(page, /dir="ltr"/)
})

test('page has no user data, autoplay, provider requests, or storage usage', () => {
  assert.doesNotMatch(page, /localStorage|sessionStorage|fetch\(|\.setItem\(|firebase|\buseEffect\b|autoplay|AudioContext|<audio|<video/)
})
