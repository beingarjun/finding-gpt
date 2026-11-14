# Enterprise roadmap

Recruit one investigating agency and one search-and-rescue partner for a synthetic tabletop exercise. Agree on operating ownership, escalation, retention and export before accepting operational records.

| Phase | Deliverables | Exit criteria |
|---|---|---|
| 0. Public training | Browser demo, synthetic fixtures, contributor guidance and CI | Demo runs without credentials. Manual intake, maps, device handoff and simulator checks pass. |
| 1. Agency sandbox | SSO, tenant isolation, case assignment, structured intake and audit history | Automated tests deny cross-tenant reads, writes and exports. An agency completes intake and review with synthetic data. |
| 2. Evidence pilot | Scanned uploads, signed custody export, retention controls and reviewer approval | Export hashes match originals. Retention and hold paths are exercised. Backup restoration meets agreed recovery objectives. |
| 3. Controlled rollout | Monitoring, on-call, disaster recovery, accessibility validation and agency-configured retention | Agency signs off procedures. Load test reaches the agreed throughput. A tabletop exercises compromised credentials and elevated queue lag. |
| 4. Expansion | Agency provisioning, optional integrations, dedicated tenant cells and capacity management | Tenant isolation is verified across integrations and geography-specific deployments. |

## Pilot scorecard

- Measure median time from intake to a reviewer-ready tip against the agency’s existing workflow.
- Measure the percentage of observations with source, local time, verification status and assigned reviewer.
- Count custody discrepancies, permission incidents, duplicate submissions, and unreviewed external exports.
- Report time-to-review and export accuracy. Treat search outcomes as agency-owned, context-dependent outcomes.

## Verification checklist

- Repeat the same upload-completion request and verify one logical scan event.
- Attempt to export an edited case using a stale approval revision and verify the request is rejected.
- Test interrupted uploads, object quarantine, and expiry of download links.
- Run a tenant restores exercise with mixed retention policies and an active legal hold.
- Test keyboard-only intake, visible focus, validation announcements and mobile layouts.
