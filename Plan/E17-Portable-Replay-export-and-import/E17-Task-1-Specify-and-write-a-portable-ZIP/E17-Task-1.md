# E17-T1 · Specify and write a portable ZIP

[Plan](../../README.md) · [E17 · Portable Replay export and import](../E17.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/export`

- [ ] Complete and verified

## Result to deliver

Export a consistent recording boundary as inspectable files with a versioned manifest.

The public export is a ZIP of readable records and assets with versioned metadata. Standard network records are useful where supported. A recording may outlive its source application, so opening it cannot require the live gateway or remote services.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E13-T3 · Write and recover bounded recordings](../../E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) — Capture the live session to bounded, recoverable local segments and finish with a consistent manifest.
- [E15-T3 · Anchor tester threads to captured evidence](../../E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) — Make a tester’s report visible to the host immediately and preserve the original context for Replay.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Include session, service and connection metadata, ordered events, comments, markers, media and suitable sanitized HAR records.
2. Document names, timestamps, checksums and optional fields.
3. Pin the last committed sequence for a live export, stream large assets and publish the final archive atomically.

## Worked example

Export at sequence 42 while a later comment arrives. Include only annotations and media belonging to the committed boundary. Give a reader enough manifest information to explain why that later comment is missing.

## Acceptance checks

- [ ] **Expected behaviour.** Inspect the archive with ordinary ZIP and JSON tools. Follow each media reference and compare the final included event with the declared boundary.
- [ ] **Failure or boundary case.** Cancel midway, simulate a missing asset and search for synthetic masked values. Incomplete files never appear as complete exports and omissions are explicitly recorded.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E17-T2 · Validate and open read-only imports](../E17-Task-2-Validate-and-open-read-only-imports/E17-Task-2.md)
- [E20-T1 · Upload replay segments and commit cloud manifests](../../E20-Cloud-history-and-retention/E20-Task-1-Upload-replay-segments-and-commit-cloud-manifests/E20-Task-1.md)
- [E24-T2 · Persist audit events with product actions](../../E24-Audit-history/E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md)

## Reference

[Product specification §§35–36](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/bundle.ts)
