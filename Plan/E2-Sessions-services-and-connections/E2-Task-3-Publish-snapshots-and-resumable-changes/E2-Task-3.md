# E2-T3 · Publish snapshots and resumable changes

[Plan](../../README.md) · [E2 · Sessions, services and connections](../E2.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/session`

- [ ] Complete and verified

## Result to deliver

Supply the single state reducer and subscription interface consumed by live views and recorders.

A session owns named services and independent connections. A service can have several endpoints and an endpoint can belong to several services. An observer watches the host side. Stable identity and ordered changes matter more than labels that happen to look unique.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T2 · Implement validated contracts and event ordering](../E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) — Turn the reviewed fixtures into shared types and runtime validation for session snapshots and events.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Define commands for service and connection state changes.
2. Commit the updated snapshot and its sequence together.
3. Support an initial snapshot followed by changes after its cursor, bounded catch-up and explicit resnapshot when history expires.
4. Close subscriptions when clients disconnect.
5. Provide an in-memory adapter with a controllable clock and document ownership of mutations.

## Worked example

Take a snapshot at sequence 10 while 11 and 12 arrive. Apply changes starting immediately after 10. Repeat with 11 already evicted. A replacement snapshot needs its own cursor so the next change cannot be skipped.

## Acceptance checks

- [ ] **Expected behaviour.** Subscribe while a client joins, disconnect during an outage and resume. The final projection equals a fresh snapshot and all three transitions occur once.
- [ ] **Failure or boundary case.** Send an older duplicate, an event from a different session and an expired cursor. Show deterministic outcomes without modifying the wrong state or silently dropping events.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E4-T1 · Model the setup and approval flow](../../E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md)
- [E5-T1 · Build a routing table for approved endpoints](../../E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md)
- [E9-T1 · Project live session data into dashboard rows](../../E9-Live-host-dashboard/E9-Task-1-Project-live-session-data-into-dashboard-rows/E9-Task-1.md)
- [E10-T2 · Negotiate and revoke client capabilities](../../E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md)
- [E11-T1 · Collect request and response diagnostics](../../E11-Connection-inspector/E11-Task-1-Collect-request-and-response-diagnostics/E11-Task-1.md)

## Reference

[Product specification §§3, 50](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/protocol/src/index.ts)
