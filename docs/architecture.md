# Enterprise architecture

This is a proposed design. The public demo runs solely in the browser.

## Deployable components

Start with a modular API service, a background worker, PostgreSQL, object storage, and a durable queue. Keep responsive case intake separate from scanning, exports and map requests. Introduce tenant-specific deployment cells where contracts, residency or scale require isolation.

```mermaid
flowchart TD
    A["Case workspace"] --> B["Authenticated API"]
    B --> C["PostgreSQL"]
    B --> D["Quarantine storage"]
    B --> E["Transactional outbox"]
    E --> F["Queue and worker"]
    F --> G["Protected evidence storage"]
    F --> H["Audit sink"]
```

## Data model

| Entity | Fields and constraints |
|---|---|
| Agency | Tenant ID, status, retention policy and residency profile |
| Membership | Tenant, verified identity, agency role and status |
| Case | Tenant and case IDs, agency reference, case state, owner and revision |
| Case assignment | Tenant, case, member, access role and expiry |
| Observation | Case, source type, observation and receipt times, time zone, claimed location, verification state and reviewer |
| Evidence object | Case, immutable object key, hash, size, media type, scan state and custody history |
| Review and export | Case, version, reviewed items, approvals, recipient scope and export digest |
| Audit event | Tenant, case reference, actor, action, outcome, UTC timestamp and correlation ID |

Include tenant ID in composite primary and foreign keys. Derive tenant identity from verified sessions and use case assignment as an additional access boundary. Use row-level policies as defense in depth. Store original bytes independently from thumbnails, redactions and derived text.

## API contract sketch

| Endpoint | Semantics |
|---|---|
| `POST /v1/cases` | Case-scoped workflow starts with a stable agency reference and idempotency key. |
| `POST /v1/cases/{id}/observations` | Draft structured observation with source, local time and UTC timestamp. |
| `POST /v1/cases/{id}/evidence-uploads` | Return a short-lived grant restricted to a quarantined object. |
| `POST /v1/cases/{id}/evidence/{item}/complete` | Verify object existence and enqueue scanning exactly once logically, with idempotent retries. |
| `POST /v1/cases/{id}/reviews` | Accept a review only for the supplied case revision. |
| `POST /v1/cases/{id}/exports` | Require an approved revision and return a scoped asynchronous export job. |
| `GET /v1/cases/{id}/audit-events` | Cursor-paginated access for authorized auditors. |

Start with OpenAPI schemas and version API changes. Use an idempotency key scoped to tenant, caller and operation, plus a normalized request hash. Return a conflict when the same key is reused with different content. Commit domain and outbox records together, deduplicate consumers by stable event ID, and isolate exhausted retries for authorized replay.

## Deployment and operations

Use separate development, staging and production accounts. Put application and database access on private networks. Use workload identity and managed keys. Require tenant-aware backups, tested restores, phased migrations and hybrid deployment rollback plans. Monitor API latency, queue age, scan success, export integrity and permission denials. Track availability across core intake independently of external maps.

Proposed initial service targets for load testing are 99.9% monthly API availability, p95 reads under 500 ms at 100 requests per second on a representative fixture, and p95 scan queue age below five minutes. Proposed restoration objectives are RPO 15 minutes and RTO four hours. Rehearse and measure before committing to contractual targets.

## Authorization and review

Use agency SSO with MFA enforced upstream and role provisioning managed by agency administrators. Intake workers create drafts, investigators verify entries on assigned cases, supervisors approve external export, and auditors get read-only event access. Test denied access as part of every workflow. Apply agency-specific retention and legal holds before deleting originals, exports or backups.

Any generated brief should cite evidence identifiers, flag uncertainty, and remain editable by a reviewer. Device platforms remain external unless a formal authorized integration exists. Maps show public geography or approved coordinates with explicit assumptions and provenance.

### Trust boundary for critical operations

Require verified law-enforcement affiliation and active agency membership before assigning critical roles. Require explicit case assignment for records, evidence, precise locations and case exports. Agency administrators grant and revoke these roles. Use separate identities and environments for open-source development and agency operations. The project owner, contributors, external partners and support staff receive no critical access through those roles. For production support, use redacted telemetry and synthetic reproductions. Test denials for non-law-enforcement identities, revoked assignments, cross-agency requests and export jobs.
