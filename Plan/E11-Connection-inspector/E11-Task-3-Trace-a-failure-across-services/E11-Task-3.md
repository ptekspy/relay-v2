# E11-T3 · Trace a failure across services

[Plan](../../README.md) · [E11 · Connection inspector](../E11.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/trace`, `tests/inspector`

- [ ] Complete and verified

## Result to deliver

Provide a trace view that follows one observed application operation between the frontend, API and update service.

Gateway timings and client timings come from different clocks. Correlate explicit request or event IDs where they exist. Show uncertainty where only time proximity is available. The same detail components will later read historical projections.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E11-T2 · Build the live connection detail view](../E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) — Display the selected client’s screen, route, DOM, logs and request timeline according to available capabilities.
- [E25-T2 · Implement the deterministic chat fixture](../../E25-Compatibility-performance-and-release-checks/E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md) — Supply an ordinary multi-service application and independent test driver shared by routing, inspection and replay work.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Join explicitly correlated diagnostic records and retain original source timestamps.
2. For uncorrelated records, present a time window and label the association as approximate.
3. Link each row back to its connection, service and supporting evidence.
4. Support a case where an expected delivery never occurs.

## Worked example

Put message M42 in the fixture’s truth log. Relay may use observations available to the supported adapter. Keep the truth log available to assertions only, so missing instrumentation remains visible to the developer.

## Acceptance checks

- [ ] **Expected behaviour.** Run the missing-message fixture and locate the last confirmed event and the first missing observation. A successful run shows delivery and display on both clients.
- [ ] **Failure or boundary case.** Put an unrelated request at the same timestamp and omit a correlation ID. The interface must not present the unrelated request as the cause or invent an unobserved server event.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E12-T3 · Compare independent client outcomes](../../E12-Independent-controls-and-device-comparison/E12-Task-3-Compare-independent-client-outcomes/E12-Task-3.md)

## Reference

[Product specification §§17–20, 29](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/network-waterfall.ts)
