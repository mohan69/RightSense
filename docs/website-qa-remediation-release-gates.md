# Corporate website QA remediation — staged, not approved for production

The audit findings are addressed in a draft source branch only. No production
deployment, actual customer data, API key, live form request, or email send is
part of this change.

## Release gates

Dependency security: the original pinned Next.js 16.4.1 build warned of known vulnerabilities. The official [15 December 2026 security release](https://nextjs.org/blog/december-2026-security-release) specifies Next 16.5.2 for active LTS. Stage that minimum version and matching lint config in a distinct dependency commit, rerun checks, and re-evaluate the advisory before release. This is a version-range finding, not evidence of an exploited website.

1. Owner and appropriate counsel review the new corporate website privacy
   notice, website terms and security & data handling draft; confirm legal
   identity from current records, applicable obligations, retention periods,
   hosting/mail access records, actual provider regions and data handling
   before removing the visible "Draft for review" marker. CloudCXO's existing
   published identity is a starting reference, not a policy copied across
   products. Each service needs a policy that matches its own data flows.
2. Owner chooses the actual monitored destination mailbox (e.g. Mohan's
   existing RightSense business mailbox), approves the email provider and agrees
   operational response coverage. The success message says **accepted for
   delivery**, not received in the mailbox. One-business-day response is an aim
   requiring monitored coverage, not a contractual SLA; remove or adjust if
   staffing is not available.
3. Configure the following **server-only runtime environment variables** in a
   protected staging/production deployment, not in Git or public client code.
   The form fails closed if delivery is disabled or configuration absent.

   - `RIGHTSENSE_ENQUIRY_ENABLED=true` only after owner and data-flow review.
   - `RIGHTSENSE_ENQUIRY_RESEND_API_KEY`: a product-specific least-privilege
     key in a secret store; never reuse CloudCXO credentials automatically.
   - `RIGHTSENSE_ENQUIRY_FROM`: verified plain address on `@rightsense.in`.
   - `RIGHTSENSE_ENQUIRY_TO`: monitored plain `@rightsense.in` address.
   - `RIGHTSENSE_ENQUIRY_ALLOWED_ORIGINS`: optional comma-separated exact HTTPS
     staging origins. Apex and www production origins are always allowed;
     local HTTP is allowed only in development or explicitly configured.

   Validate sender domain and provider retention/processing, deploy with
   TLS, ingress request-size and rate limits (the application has only a
   bounded instance-local limit), no request-body logging, restricted
   mailbox access, bounce/delivery alerts, and regular review/deletion of
   completed correspondence. The provider is the delivery queue; no CRM or
   enquiry database is created. If durable CRM/spreadsheet tracking is
   needed, separately approve that store and privacy/retention policy.
4. Run a mocked transport + preview UI walkthrough first, then separately
   authorize one synthetic end-to-end message to the monitored mailbox and
   verify provider delivery and receipt by the owner. Do not execute a live
   send to verify this draft. If missing configuration, provider failure,
   timeout or rejection occurs, the form retains the user's fields and
   exposes direct email as a fallback. Unchanged retries use the same
   provider idempotency key. No automatic reply or marketing subscription.
5. The always-on tawk.to iframe was removed from corporate pages to eliminate
   obscured mobile controls and unconditional third-party loading. Direct
   contact and the intake form remain. If live chat is business-critical,
   restore only as an explicitly launched, tested separate experience with
   its actual privacy/vendor disclosure; do not restore the auto overlay.
6. Verify the desktop dropdown closes on outside click and Escape; mobile
   users can open a full labelled navigation or immediately use Discuss.
   Recheck 390x844 and 1440x900 layouts, CTA links and legal pages. Review the
   archived TalentPulse route (no sales CTA, noindex, no portfolio promotion).
   ConfirmIQ remains active, CloudCXO is linked with approved qualification
   and fee language; do not claim a technical integration.
7. After all above and owner sign-off, remove draft marker, merge only the
   approved branch and deploy through existing Hostinger process, with
   production smoke tests and rollback to prior version available.

## Local verification

```sh
npm ci
node --experimental-strip-types --test tests/enquiry.test.mjs
npm run lint
npm run build
```

The tests use fake addresses and fake provider responses with an injected
transport. For local browser QA run `npm run dev` with delivery disabled;
clicking Submit can assert the honest unavailable outcome, without sending.
