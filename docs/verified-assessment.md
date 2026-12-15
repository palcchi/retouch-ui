# Verified foundations assessment

Private bank: 35 original questions across seven Foundations topics. The actual exam selects 20, randomizes choice order, and requires 80% to pass. A current attempt can be resumed for 45 minutes; up to three new attempts per rolling 24 hours. These are initial product defaults, not professional accreditation. The 70-case practice prerequisite is self-reported and is not used as the grading evidence.

Database migration: `20261215070110_retouch_verified_foundations_backend` (applied in the Retouch UI project). The private schema is not exposed through the Data API. The service-only RPCs are SECURITY INVOKER; ordinary roles have no execution grant. Only the edge functions receive server credentials from environment variables. The questions and answers are intentionally not stored in this public repository.

`retouch-assessment` (user JWT required) derives the user ID from the validated Google session. It accepts start, list and submit. `retouch-verify` (public) accepts one exact random certificate code, and returns only course, issue date, code and the holder name if explicit consent was provided. No listing of public holders, emails, user IDs, or scores. The private name is always visible to the owner. An issued certificate is one per account and course version.

On 15 December 2026 the database was tested in a rolled-back transaction: prerequisite gate, 20-question redacted snapshot, resume, ownership, invalid-answer rejection, fail and pass scores, certificate issuance, idempotent resubmission, name privacy, unknown codes, and owner listing. An additional rolled-back test covered expiry, the three-attempt limit, the exact 80% passing boundary, explicit public-name consent and revocation. No artificial attempts or certificates persisted. This is not proof of real Google session end-to-end behavior; that requires an authorized test account.

Deployment: keep `verify_jwt=true` on retouch-assessment and `verify_jwt=false` on retouch-verify. The latter implements only a minimal exact-code read, with no authenticated or write actions.

The owner-facing exam and certificate dashboard use the existing Google session. Certificates include a locally generated QR with a public verification link; Print / save PDF opens the browser's native print dialog. Automated screenshot and print fixtures are explicitly marked as non-issued QA examples. They do not create database certificates.

## Release hold and visual refinement

Public certificate issuance is paused pending review of the operator's registration and permission requirements. This is an operational precaution, not a legal determination. The existing verification and owner-listing endpoints remain available. Both the assessment transport and the user-facing exam entry default to a closed release state; enabling issuance requires an intentional backend and frontend release after maintainer review. Existing certificates are not revoked. The public preview is explicitly non-issued, uses the nil UUID, and creates no record. The centered template uses the site wordmark without punctuation, a large adaptive name, a short visible verification address with the exact verification URL as its hyperlink, and a real locally generated QR. No external shortening or QR service is used.
