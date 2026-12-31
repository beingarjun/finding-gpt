# Access verification matrix (future deployment)

This matrix describes expected access decisions for a future agency deployment. It is documentation only and uses synthetic data. It is based on the access model in `docs/architecture.md` and the risks in `SECURITY.md`.

Roles and records shown here are fictional examples.

| Actor (synthetic) | Requested action | Case relationship | Expected result |
|---|---|---|---|
| Investigator Rivera (Agency A, verified identity, active assignment) | View case record "TRAINING-CASE-001" | Assigned to the case (same agency) | Allow. Authorized investigator positive control: verified identity, active case-scoped role, and agency match. |
| Person with unverified identity claim ("Alex Taylor", no agency verification) | View case record "TRAINING-CASE-001" | None (identity not verified) | Deny. Identity is unverified; no case or agency access is granted until an agency administrator verifies identity and role. |
| GitHub contributor "dev-contributor" (merged a docs PR) | Read case evidence for "TRAINING-CASE-001" | None (public contributor only) | Deny. GitHub contributor status confers no operational access to case records or evidence. |
| Project member "ops-volunteer" (non-law-enforcement project member) | Open "TRAINING-CASE-001" workspace | Project member, not authorized law-enforcement personnel | Deny. Operational case access is reserved for authorized law-enforcement personnel. |
| Former investigator Morgan (Agency A, identity verified, assignment revoked) | View case record "TRAINING-CASE-001" | Previously assigned; assignment revoked by agency administrator | Deny. Revoked assignment removes case access; revocation takes effect for subsequent access checks. |
| Investigator Rivera (Agency A, verified, active assignment) | View case record "TRAINING-CASE-099" (Agency B case) | No relationship; different agency tenant | Deny. Cross-agency record access is blocked by tenant boundary and case-membership checks. |
| Investigator Rivera (Agency A, verified, active assignment) | Export case packet for "TRAINING-CASE-001" | Assigned to the case; export permission granted; supervisory approval recorded | Allow. Export is permitted only with required permission, scoped grant, and audited supervisory approval. |
| Investigator Rivera (Agency A, verified, active assignment) | Export case packet for "TRAINING-CASE-001" | Assigned to the case; no export permission or supervisory approval | Deny. Export requires explicit permission and supervisory approval; attempt is logged. |
| Agency A administrator (verified) | Grant Investigator Rivera case-specific access to "TRAINING-CASE-001" | Same agency; administrator role | Allow. Agency administrators verify identities and grant case-specific roles. |
| Agency A administrator (verified) | Grant access to Agency B case record "TRAINING-CASE-099" | Different agency tenant | Deny. Cross-agency grants are not permitted; tenant boundaries prevent cross-agency disclosure. |

## Notes

- "Allow" decisions still require server-derived tenant context, case-membership checks, and audit logging as described in `docs/architecture.md`.
- Exports use scoped, short-lived download grants and record who approved and downloaded the export.
- All examples are fictional. Real case data must only be handled in authorized systems.
