'use client'

import Link from 'next/link'
import reviewCopy from './livingCovenantReviewCopy.json'

/**
 * Preview-only, non-persistent editorial surface. This is NOT an authorization
 * control and is not used to read or write personal data.
 *
 * Copy mirrors the English review draft in:
 * LifeLoggerAI/urai-content/src/editorial/livingCovenant.ts
 * Upstream canonical issue: LifeLoggerAI/urai-labs-llc#494.
 */
export const LIVING_COVENANT_REVIEW_COPY_VERSION = reviewCopy.version

export default function LivingCovenantReviewPanel() {
  return (
    <aside
      aria-label="Optional Genesis values and privacy information"
      data-testid="urai-living-covenant-review"
      data-review-only="true"
      style={{
        position: 'fixed',
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)',
        right: 'calc(env(safe-area-inset-right, 0px) + 12px)',
        zIndex: 2147483580,
        width: 'min(360px, calc(100vw - 24px))',
        maxHeight: 'min(65dvh, 500px)',
        overflowY: 'auto',
        background: '#0b1523',
        color: '#f5f9ff',
        border: '2px solid #78d7e6',
        borderRadius: '14px',
        fontFamily: 'system-ui, sans-serif',
        boxShadow: '0 4px 18px rgba(0,0,0,.65)',
      }}
    >
      <details
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.currentTarget.open = false
            event.stopPropagation()
          }
        }}
      >
        <summary
          style={{
            minHeight: '48px',
            padding: '14px 16px',
            cursor: 'pointer',
            fontWeight: 700,
            lineHeight: 1.5,
            listStylePosition: 'inside',
          }}
        >
          {reviewCopy.title}
        </summary>
        <div style={{ padding: '0 16px 16px', fontSize: '15px', lineHeight: 1.65 }}>
          <h2 style={{ marginTop: 0, fontSize: '20px', lineHeight: 1.3 }}>{reviewCopy.heading}</h2>
          <p><strong>{reviewCopy.summary}</strong></p>
          {reviewCopy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <nav aria-label="Your choices" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {reviewCopy.actions.map((action) => (
              <Link
                key={action.id}
                href={action.href}
                style={{ display: 'inline-flex', minHeight: '48px', alignItems: 'center', color: '#a7f0fa', textDecoration: 'underline' }}
              >
                {action.label}
              </Link>
            ))}
          </nav>
          <p style={{ fontSize: '12px' }}>Editorial review preview only. No audio, account access, or personal-memory data is used by this panel.</p>
        </div>
      </details>
    </aside>
  )
}
