import Link from 'next/link'
import reviewCopy from './livingCovenantReviewCopy.json'

/**
 * Review-only route entry point. Rendering is disabled by default by the
 * existing dual environment gate in RootLayout.
 *
 * Keep all expanded copy in a dedicated page: a fixed full-text disclosure
 * obstructed the consumer's Return Home control at narrow mobile widths.
 * This small link is NOT a privacy permission or model policy.
 */
export const LIVING_COVENANT_REVIEW_COPY_VERSION = reviewCopy.version

export default function LivingCovenantReviewPanel() {
  return (
    <aside
      aria-label="Optional Genesis values information"
      data-testid="urai-living-covenant-review-entry"
      data-review-only="true"
      style={{
        position: 'fixed',
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)',
        right: 'calc(env(safe-area-inset-right, 0px) + 12px)',
        zIndex: 2147483580,
        maxWidth: 'calc(100vw - 24px)',
        background: '#0b1523',
        border: '2px solid #78d7e6',
        borderRadius: '12px',
        fontFamily: 'system-ui, sans-serif',
        boxShadow: '0 4px 18px rgba(0,0,0,.65)',
      }}
    >
      <Link
        data-testid="urai-living-covenant-review-link"
        href="/review/living-covenant"
        style={{
          display: 'inline-flex',
          minHeight: '48px',
          alignItems: 'center',
          padding: '10px 16px',
          color: '#f5f9ff',
          fontSize: '15px',
          fontWeight: 700,
          lineHeight: 1.5,
          textDecoration: 'underline',
          textUnderlineOffset: '3px',
        }}
      >
        {reviewCopy.title}
      </Link>
    </aside>
  )
}
