# E11-T1 · Collect request and response diagnostics

[Plan](../../README.md) · [E11 · Connection inspector](../E11.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/diagnostics`

- [ ] Complete and verified

## Result to deliver

Produce bounded, sanitized request and stream metadata for live inspection and later recording.

Gateway timings and client timings come from different clocks. Correlate explicit request or event IDs where they exist. Show uncertainty where only time proximity is available. The same detail components will later read historical projections.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E5-T3 · Support WebSockets and development hot reload](../../E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) — Keep bidirectional application traffic and framework live updates working alongside ordinary page requests.
- [E2-T3 · Publish snapshots and resumable changes](../../E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) — Supply the single state reducer and subscription interface consumed by live views and recorders.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Record service and connection IDs, request correlation, route, method, status, duration and closure reason.
2. Distinguish waiting, cancelled and failed requests.
3. Use an explicit allowlist for retained fields and mask sensitive query values before broadcast.
4. Summarize long-lived streams without retaining their complete message payloads.

## Worked example

Give two clients a simultaneous /messages request and return a 500 to only one. Compare connection ID, service ID, request ID, start, end and status. Document which timing stages are measured at the gateway.

## Acceptance checks

- [ ] **Expected behaviour.** Compare the inspector fixture against a successful request, an HTTP 500 and a cancelled stream. Status, correlation and timing must distinguish all three.
- [ ] **Failure or boundary case.** Run concurrent identical routes across clients with a synthetic private value. Records remain distinct and the value appears in neither the event stream nor diagnostic logs.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E11-T2 · Build the live connection detail view](../E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md)
- [E13-T2 · Align concurrent sources and identify gaps](../../E13-Synchronized-recording/E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md)

## Reference

[Product specification §§17–20, 29](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/network-waterfall.ts)
