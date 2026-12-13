# E16-T3 · Navigate from search results to Replay

[Plan](../../README.md) · [E16 · Local history and search](../E16.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/history`

- [ ] Complete and verified

## Result to deliver

Make each result open the relevant connection, panel and exact historical moment.

The manifest and committed segments are the source of truth. Search indexes are derived and disposable. All matches carry a stable session and cursor so a user can inspect the original evidence.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E16-T2 · Index and query retained evidence](../E16-Task-2-Index-and-query-retained-evidence/E16-Task-2.md) — Support literal text and structured predicates within one recording or across retained sessions.
- [E14-T2 · Build live and historical timeline navigation](../../E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) — Add a session timeline, per-connection filtering and a visible Live control with independent viewing state.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Provide current-session and library scopes with visible filter state.
2. Render concise matched context and time.
3. Preserve the query on return from a result and cancel older queries when input changes.
4. Handle empty libraries, unindexed recordings and storage errors independently.

## Worked example

With two requests at the same timestamp, select the second result and return to the list. Use the event ID to reach the exact request and preserve navigation even after sorting or filtering.

## Acceptance checks

- [ ] **Expected behaviour.** Open a request match and a pinned comment from different sessions. Each selects the intended panel and cursor, and returning restores the filters and result position.
- [ ] **Failure or boundary case.** Remove a recording between search and open. Explain the stale result, refresh the list and leave any already open session intact.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E17-T3 · Rehearse cross-machine failure handoff](../../E17-Portable-Replay-export-and-import/E17-Task-3-Rehearse-cross-machine-failure-handoff/E17-Task-3.md)
- [E19-T3 · Enforce paid features consistently offline and online](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md)
- [E20-T2 · Open and search cloud history](../../E20-Cloud-history-and-retention/E20-Task-2-Open-and-search-cloud-history/E20-Task-2.md)

## Reference

[Product specification §§34, 37](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/query.ts)
