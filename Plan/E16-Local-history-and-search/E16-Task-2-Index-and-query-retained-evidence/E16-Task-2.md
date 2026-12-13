# E16-T2 · Index and query retained evidence

[Plan](../../README.md) · [E16 · Local history and search](../E16.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/history/search`

- [ ] Complete and verified

## Result to deliver

Support literal text and structured predicates within one recording or across retained sessions.

The manifest and committed segments are the source of truth. Search indexes are derived and disposable. All matches carry a stable session and cursor so a user can inspect the original evidence.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E16-T1 · Catalogue local sessions and retention](../E16-Task-1-Catalogue-local-sessions-and-retention/E16-Task-1.md) — Build a local catalogue with listing, reopen, storage use and whole-session removal.
- [E15-T3 · Anchor tester threads to captured evidence](../../E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) — Make a tester’s report visible to the host immediately and preserve the original context for Replay.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Index sanitized routes, HTTP status, logs, service and client labels, notes and comments.
2. Define AND semantics, ordering and pagination with a stable tie-breaker.
3. Store event or annotation IDs alongside cursors.
4. Support incremental updates, deletion and a complete rebuild from retained evidence.

## Worked example

Place a 500 on /account and a 200 on /checkout in the same session. A combined query for /checkout and 500 must match both predicates on the same request to qualify.

## Acceptance checks

- [ ] **Expected behaviour.** Search /checkout with status 500 across three fixtures containing several lookalikes. Compare exact result IDs with a simple scan and repeat after rebuilding the index.
- [ ] **Failure or boundary case.** Remove a session during indexing and query a masked value. Deleted rows disappear, masked values remain absent and a malformed filter produces a useful validation error.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E16-T3 · Navigate from search results to Replay](../E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md)

## Reference

[Product specification §§34, 37](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/query.ts)
