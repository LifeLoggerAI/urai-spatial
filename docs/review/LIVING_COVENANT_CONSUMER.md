# A Light in the Darkness — consumer integration review

**2026-11-28 · REVIEW ONLY · NO-GO · NOT DEPLOYED**

## Authorities and evidence scope

- Canonical English copy: `LifeLoggerAI/urai-content/src/editorial/livingCovenant.ts` version `2026-11-28-review-1`, Content PR [#130](https://github.com/LifeLoggerAI/urai-content/pull/130) at `06e4e010577cbde277fbf3dd63d68cf8774babc5`.
- Human-directed narrative/governance: `LifeLoggerAI/urai-labs-llc#494`; institutional hold `#493`.
- Canonical consumer runtime is `urai-spatial/urai-tier1`. Legacy `LifeLoggerAI/UrAi` is not a release target.
- `urai-tier1/src/app/livingCovenantReviewCopy.json` is a **local, committed** mirror of the canonical Content English copy, pinned to its exact source commit. No runtime fetch or data sharing.
- This narrative is not a consent grant, access-control system, model prompt, spiritual requirement, medical or clinical promise, or AI personhood assertion.

## Collision repair: no global overlay

The original review-only `LivingCovenantReviewPanel` floated across all worlds. A separate *synthetic* Chromium fixture found its expanded state overlapped a mocked Return Home control at 320px and 390px. This is a valid design warning but is **not** proof of a defect in the real Genesis routes.

**Resolution:** remove that floating component and its global layout insertion. The review message now lives on a dedicated, optional page at `/review/living-covenant`, so no additional UI can cover the live world's navigation, consent, return or exit controls. The dedicated page is intentionally not added to production navigation, search indexes, or automatically shown during onboarding. A later public integration requires per-realm placement evidence and independent approval.

The page itself fails closed with `notFound()` unless **both** `NEXT_PUBLIC_URAI_PREVIEW_MODE=true` and `NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED=true`. Robots are `noindex,nofollow`. Flags enable only editorial review, never a privileged action or deployment authorization.

- Plain English semantic `main`, `article`, `h1`, `nav` and links.
- Scrollable page with safe-area offsets, readable large text, 48px minimum link targets, visible focus from existing `accessibility.css`.
- Existing `LocaleRuntime` supports only reviewed English for this copy. Locale is explicitly `en` on review content; no unreviewed translations are presented as complete.
- No autoplay, media effects, browser persistence, account access, private-memory reads/writes, added provider calls, model generation, or worker activity.
- Existing realms and their security/accessibility controls remain unchanged.

## Verified and unverified

- [x] Canonical Content and Spatial source mirror reconciled against pinned Content revision.
- [x] Original synthetic fixture identified phone overlap (320px and 390px); collision was **designed out** of shared layout by removing overlay.
- [x] Source tests updated to require dual gate, direct-route protection, page semantics, no global overlay and nonpublishing copy.
- [ ] Actual local Node tests against the revised source; attach output and SHA.
- [ ] Full typecheck / Next build and isolated exact-SHA preview.
- [ ] Browser visit to **real** preview /review/living-covenant, including both flags ON/OFF and direct URL denial.
- [ ] Desktop/tablet/mobile; 320px width, 200% zoom, focus order, screen reader, text-only, reduced-motion, sensory-safe, privacy/nav controls.
- [ ] Confirm legacy routes remain unaffected and all private-memory access stays blocked using provider-side evidence.
- [ ] Qualified **independent humans** review editorial, accessibility, privacy/security, and exact SHA before approval. Do not self-approve.

## Runner blocker and authority

GitHub Actions failed before useful job steps and logs (404) in prior runs. GitHub support #4889576 (billing/2FA runner-admission) remains open; the provider has not confirmed recovery. Do not call those checks passes, bypass protected gates, rerun unsafe deploy workflows, or infer that all failures are source defects.

**Release state:** HOLD / NO-GO. No merge, deploy, production publication, autonomous worker restart, credential creation, provider mutation, or private-memory write is authorized.
