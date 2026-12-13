# E2-T2 · Implement validated contracts and event ordering

[Plan](../../README.md) · [E2 · Sessions, services and connections](../E2.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/contracts`

- [ ] Complete and verified

## Result to deliver

Turn the reviewed fixtures into shared types and runtime validation for session snapshots and events.

A session owns named services and independent connections. A service can have several endpoints and an endpoint can belong to several services. An observer watches the host side. Stable identity and ordered changes matter more than labels that happen to look unique.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E1-T1 · Establish the workspace and verification commands](../../E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) — Create the smallest buildable TypeScript workspace that can host a CLI, a browser app and shared contracts.
- [E2-T1 · Define identities and versioned fixtures](../E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) — Write a small language-neutral contract and JSON examples before the runtime and UI diverge.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Expose parsers for boundary data, a compact error shape, and serializable projections for browser consumers.
2. Assign a monotonically increasing session sequence at the authority while retaining source sequence and capture time.
3. Define a source epoch for producers that restart.
4. Use one event key across retries, include a correlation ID where available and preserve optional capability metadata.
5. Keep network and UI adapters outside this package.

## Worked example

For a producer with two restarts, sequence 1 can occur three times. Compare keys formed from producer, epoch and sequence, then show which authoritative session position each distinct observation acquired. This fixture anchors later recorder deduplication.

## Acceptance checks

- [ ] **Expected behaviour.** Round-trip every valid fixture and compare IDs, timestamps, event keys and order after serialization. Simulate equal clocks and a restarted producer whose sequence begins again.
- [ ] **Failure or boundary case.** Reject invalid references, missing discriminators and unsupported required versions with a field path. Replaying the same event key twice must produce one transition.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E2-T3 · Publish snapshots and resumable changes](../E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md)
- [E3-T1 · Parse ports, names and saved projects](../../E3-Project-configuration-and-dependencies/E3-Task-1-Parse-ports-names-and-saved-projects/E3-Task-1.md)
- [E13-T1 · Define the recording format and capture policy](../../E13-Synchronized-recording/E13-Task-1-Define-the-recording-format-and-capture-policy/E13-Task-1.md)
- [E24-T1 · Define the audit event and append interface](../../E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md)

## Reference

[Product specification §§3, 50](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/protocol/src/index.ts)
