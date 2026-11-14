# Security

Use synthetic records in public issues and pull requests. For a vulnerability, request a private reporting channel from the maintainer before providing details. For information about a real case, use the investigating agency's channel.

| Risk | Enterprise control and verification |
|---|---|
| Cross-agency disclosure | Server-derived tenant context, case membership checks, database row policies, and object-storage scope. Test list, read, export, background jobs and restore paths with two tenants. |
| Evidence tampering | Record SHA-256, uploader, source and custody events. Re-verify original bytes on export. Record derivatives separately. |
| Malicious attachments | Issue bounded uploads into quarantine. Check size and actual type, scan for malware, isolate rendering, and authorize access after clearance. |
| Prompt injection | Treat tips and files as untrusted input. Restrict tools and schemas. Require human review of proposed text before external export. |
| Sensitive telemetry | Use opaque IDs and structured allowlisted attributes. Keep free text, images, device locations and credentials out of logs. |
| Unauthorized sharing | Require permission for export, scope download grants, use short-lived URLs and audit supervisory approval. |
| Inaccurate map or simulation output | Record source, time, mode and assumptions. Keep training workloads separate from operational records. |
