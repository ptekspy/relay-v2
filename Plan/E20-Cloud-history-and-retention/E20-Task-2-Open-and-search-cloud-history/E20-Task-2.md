# E20-T2 · Open and search cloud history

[Plan](../../README.md) · [E20 · Cloud history and retention](../E20.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/host/cloud-library`, `packages/history/remote`

- [ ] Complete and verified

## Result to deliver

Give authorized devices the same evidence navigation they have in local history.

Cloud history extends the portable recording model. A local-only choice keeps evidence on the host. Use storage adapters with synthetic data for development and make quotas and retention durations configurable.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E20-T1 · Upload replay segments and commit cloud manifests](../E20-Task-1-Upload-replay-segments-and-commit-cloud-manifests/E20-Task-1.md) — Support resumable transfer of a permitted recording while keeping local-only sessions local.
- [E16-T3 · Navigate from search results to Replay](../../E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) — Make each result open the relevant connection, panel and exact historical moment.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Add an owner-scoped query and read adapter using the local search predicates and replay cursor.
2. Keep local and cloud scopes visible and avoid listing a synchronized recording twice.
3. Apply current access to every result and asset read.
4. Define stale and unavailable states for disconnected clients.

## Worked example

Use two owners who each have a recording with identical title and route. Cache and fetch the first result, then switch accounts. The previous owner’s results and media must disappear from the visible library.

## Acceptance checks

- [ ] **Expected behaviour.** From a second synthetic client, search for a recorded failure, open its frame and compare the cursor with the local library. An unrelated owner sees no matches.
- [ ] **Failure or boundary case.** Revoke access after fetching the list or go offline during an asset read. Remove inaccessible results and explain the missing evidence without borrowing from a local recording.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E20-T3 · Apply quotas, retention and deletion](../E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md)

## Reference

[Product specification §§34, 37, 49](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/recording/src/storage.ts)
