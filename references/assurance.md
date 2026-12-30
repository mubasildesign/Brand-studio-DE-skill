# Defensive release review

Use supplied project artifacts and approved local fixtures. Do not contact external systems, collect credentials, reproduce exploits or mutate live resources. Keep sensitive evidence out of public files.

1. Establish scope and data classification. List in-scope flows, actors, infrastructure and unavailable evidence.
2. Trace one representative data item from collection through processing, storage, export and deletion. Record the control owner on each boundary.
3. Compare documented controls with observed configuration and approved test results. Label stale or partial evidence. A missing report does not prove a defect.
4. For each gap describe the user impact, reach, evidence confidence, immediate containment option, durable correction and retest. Preserve the original artifact.
5. Record accepted exceptions separately from passes. Escalate time-sensitive legal questions to qualified reviewers. Verify current requirements using authoritative sources.

| Control | Expected behavior | Supplied evidence | Status | Owner | Safe retest |
|---|---|---|---|---|---|
| Form privacy | Only agreed fields reach analytics | Redacted event fixture | Unverified until inspected | Project owner | Submit synthetic input to isolated mock and inspect outgoing fields |
