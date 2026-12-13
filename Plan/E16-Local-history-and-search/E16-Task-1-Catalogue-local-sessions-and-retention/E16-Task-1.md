# E16-T1 · Catalogue local sessions and retention

[Plan](../../README.md) · [E16 · Local history and search](../E16.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/history/local`

- [ ] Complete and verified

## Result to deliver

Build a local catalogue with listing, reopen, storage use and whole-session removal.

The manifest and committed segments are the source of truth. Search indexes are derived and disposable. All matches carry a stable session and cursor so a user can inspect the original evidence.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E13-T3 · Write and recover bounded recordings](../../E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) — Capture the live session to bounded, recoverable local segments and finish with a consistent manifest.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Discover committed manifests and track duration, connection count, storage size and interrupted status.
2. Isolate storage by workspace and define what happens when a limit is reached.
3. Implement deletion across events, assets and derived indexes through an idempotent lifecycle hook.
4. Protect active writers from accidental removal.

## Worked example

Keep two recordings with a shared icon or screenshot. Remove one and verify the remaining asset resolves. Describe how the size report treats shared content and what the user can reclaim by deleting a recording.

## Acceptance checks

- [ ] **Expected behaviour.** Record two sessions, restart the app and reopen each by ID. Delete one and verify the other remains readable with accurate size and duration.
- [ ] **Failure or boundary case.** Interrupt deletion and leave a partial recording in the catalogue. Recover to a consistent state, label incomplete data and retain assets referenced by surviving sessions.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E16-T2 · Index and query retained evidence](../E16-Task-2-Index-and-query-retained-evidence/E16-Task-2.md)

## Reference

[Product specification §§34, 37](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/query.ts)
