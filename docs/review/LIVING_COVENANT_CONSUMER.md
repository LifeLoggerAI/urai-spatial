# A Light in the Darkness — consumer integration review

**2026-11-28 · REVIEW ONLY · NO-GO · NOT DEPLOYED**

## Authority and purpose
- Canonical English editorial source: `LifeLoggerAI/urai-content/src/editorial/livingCovenant.ts` version `2026-11-28-review-1`.
- Human-directed founder copy and work order: `LifeLoggerAI/urai-labs-llc#494`.
- Institution-wide operational hold: `LifeLoggerAI/urai-labs-llc#493`.
- Consumer runtime owner: `LifeLoggerAI/urai-spatial/urai-tier1`; **do not deploy legacy `LifeLoggerAI/UrAi`**.
- The proposed panel is an optional **values explainer**, not a consent grant, security enforcement point, telemetry source, religious instruction, clinical promise, or model/worker system prompt.
- **Copy reconciliation:** `urai-tier1/src/app/livingCovenantReviewCopy.json` is a local mirror of canonical Content `src/editorial/livingCovenant.ts` pinned to exact commit `06e4e010577cbde277fbf3dd63d68cf8774babc5`. The JSX now renders this JSON instead of maintaining separate text literals. Regenerate/compare on every Content edit; this is not yet an automatically enforced cross-repo release gate.

## Implementation
`src/app/LivingCovenantReviewPanel.tsx` is mounted in the existing root layout **only** when both `NEXT_PUBLIC_URAI_PREVIEW_MODE=true` and `NEXT_PUBLIC_URAI_LIVING_COVENANT_REVIEW_ENABLED=true` are set at build time. Default and production paths render nothing. These flags are NOT permission to deploy or an authorization security gate.

- Native `details/summary` disclosure, collapsed by default. No autoplay, focus hijack, flashing, storage, tracking or network requests.
- Added local Escape handling for the optional disclosure while preserving ordinary realm navigation when the panel is not focused. The control is a small client component; it still requires no user data, provider access, audio/video or storage.
- Local WCAG contrast arithmetic for the static panel gives 17.35:1 body text (#f5f9ff on #0b1523) and 14.39:1 link text (#a7f0fa on #0b1523). This does **not** replace rendered visual/a11y verification.
- Keyboard focusable, minimum 48px summary and action targets, text equivalent, visible focus via the already imported `accessibility.css`, legible contrast, mobile safe-area offsets, independently scrollable height.
- Nonreligious copy, no AI personhood or spiritual salvation claims; no mental-health diagnoses or claims of certain outcomes.
- Existing `LocaleRuntime` admits only reviewed English; no invented translations. Review screen-reader behavior in RTL preferences to ensure English fallback direction remains correct.
- Does not alter `SensorySafeRuntime`, Passport permissions, data write paths, Shadow, Replay, existing spatial navigation/scene registry or the autonomous/agent layers.
- The global review preview keeps realm content untouched. This is a lightweight cross-realm slot, not confirmed across all specific routes until browser proofs exist.

## Testing and required review
- [x] Connected-source comparison: 16/16 exact text, structure, version and review gating checks passed against pinned Content commit (source-only, not runtime).
- [ ] Runtime preview with flag pair ON: preview-only disclosure displayed on /, /home, /life-map, /shadow, /mirror, /council, /passport and Replay where accessible.
- [ ] Both flags OFF / only one ON: zero panel HTML and no additional private data reads or network.
- [ ] Keyboard Tab / Shift-Tab / Enter / Space, keyboard Escape through existing app, screen-reader label structure, focus visibility.
- [ ] 320px mobile, tall desktop, OS zoom 200%, reduced motion, sensory safe, high contrast, captions/muted mode.
- [ ] Interactive controls do not overlap critical navigation/consent/exit controls in any realm. Reposition or remove panel if collisions exist.
- [ ] Independent accessibility and privacy reviewers sign exact SHA; separate founder editorial approval.
- [ ] Keep all worker/research operations, deployments, credentials, production writes and private-memory writes OFF throughout review.

**CI finding:** GitHub workflows fail with empty job steps and logs returning 404; independent attribution of every failure remains unresolved. Known organization-level GitHub Actions billing/admission issue #4889576 is a plausible contributing blocker. Rerunning the unchanged workflows would not prove a fix. A protected CI recovery and exact-head rebuild are still required.

**Status:** Source-review checks 16/16 PASS; full automated build, hosted browser/devices, accessibility acceptance, provider and independent reviews remain UNVERIFIED. Source branch only; no production admission.
