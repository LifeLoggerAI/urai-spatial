import Link from 'next/link'

/**
 * Preview-only, non-persistent editorial surface. This is NOT an authorization
 * control and is not used to read or write personal data.
 *
 * Copy mirrors the English review draft in:
 * LifeLoggerAI/urai-content/src/editorial/livingCovenant.ts
 * Upstream canonical issue: LifeLoggerAI/urai-labs-llc#494.
 */
export const LIVING_COVENANT_REVIEW_COPY_VERSION = '2026-11-28-review-1'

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
      <details>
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
          Our promise to you
        </summary>
        <div style={{ padding: '0 16px 16px', fontSize: '15px', lineHeight: 1.65 }}>
          <h2 style={{ marginTop: 0, fontSize: '20px', lineHeight: 1.3 }}>A light in the darkness</h2>
          <p><strong>Your life matters. Your memories belong to you. Your choices remain yours.</strong></p>
          <p>In every world, you can pause, question, choose, and leave.</p>
          <p>UrAi is here to help you reflect, not to decide who you are or claim certainty where none exists.</p>
          <p>If something goes wrong, we will seek the truth, protect people, and work to repair what we can.</p>
          <nav aria-label="Your choices" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              href="/passport"
              style={{ display: 'inline-flex', minHeight: '48px', alignItems: 'center', color: '#a7f0fa', textDecoration: 'underline' }}
            >
              Privacy and choices
            </Link>
            <Link
              href="/"
              style={{ display: 'inline-flex', minHeight: '48px', alignItems: 'center', color: '#a7f0fa', textDecoration: 'underline' }}
            >
              Return home
            </Link>
          </nav>
          <p style={{ fontSize: '12px' }}>Editorial review preview only. No audio, account access, or personal-memory data is used by this panel.</p>
        </div>
      </details>
    </aside>
  )
}
