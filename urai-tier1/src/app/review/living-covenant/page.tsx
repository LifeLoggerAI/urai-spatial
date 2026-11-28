import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import reviewCopy from '../../livingCovenantReviewCopy.json'

export const metadata: Metadata = {
  title: 'A light in the darkness — review only | UrAi',
  description: 'An accessible, optional, unapproved review of the ONE URAI Genesis values statement.',
  robots: { index: false, follow: false },
}

// A direct URL must NEVER bypass the review-only feature gate. No backend reads
// are performed by this page. The rest of Genesis keeps its production HOLD.
export default function LivingCovenantReviewPage() {
  const reviewEnabled =
    process.env.NEXT_PUBLIC_URAI_PREVIEW_MODE === 'true' &&
    process.env.NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED === 'true'

  if (!reviewEnabled) notFound()

  return (
    <main
      data-testid="urai-living-covenant-review-page"
      data-review-only="true"
      lang="en"
      dir="ltr"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2147483575,
        overflowX: 'hidden',
        overflowY: 'auto',
        height: '100dvh',
        width: '100%',
        background: '#07101a',
        color: '#f5f9ff',
        fontFamily: 'system-ui, sans-serif',
        padding: 'calc(env(safe-area-inset-top, 0px) + 76px) max(20px, env(safe-area-inset-right, 0px)) calc(env(safe-area-inset-bottom, 0px) + 96px)',
        boxSizing: 'border-box',
      }}
    >
      <article style={{ maxWidth: '720px', margin: '0 auto', lineHeight: 1.75, fontSize: '18px' }}>
        <p style={{ color: '#a7f0fa', fontSize: '14px', letterSpacing: '0.04em' }}>
          REVIEW PREVIEW — NOT PRODUCTION CERTIFIED
        </p>
        <h1 style={{ fontSize: 'clamp(28px, 6vw, 42px)', lineHeight: 1.2 }}>{reviewCopy.heading}</h1>
        <p><strong>{reviewCopy.summary}</strong></p>
        {reviewCopy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <nav aria-label="Your choices" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          {reviewCopy.actions.map((action) => (
            <Link
              key={action.id}
              href={action.href}
              style={{
                display: 'inline-flex',
                minHeight: '48px',
                alignItems: 'center',
                padding: '8px 0',
                color: '#a7f0fa',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              {action.label}
            </Link>
          ))}
        </nav>
        <p style={{ marginTop: '24px', color: '#c0cee0', fontSize: '14px' }}>
          This is an English-only, optional editorial review. Use your browser Back button to return
          to the previous world. No account, personal memories, sound, or model generation is needed.
        </p>
      </article>
    </main>
  )
}
