# E11-T2 · Build the live connection detail view

[Plan](../../README.md) · [E11 · Connection inspector](../E11.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/inspector`

- [ ] Complete and verified

## Result to deliver

Display the selected client’s screen, route, DOM, logs and request timeline according to available capabilities.

Gateway timings and client timings come from different clocks. Correlate explicit request or event IDs where they exist. Show uncertainty where only time proximity is available. The same detail components will later read historical projections.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E11-T1 · Collect request and response diagnostics](../E11-Task-1-Collect-request-and-response-diagnostics/E11-Task-1.md) — Produce bounded, sanitized request and stream metadata for live inspection and later recording.
- [E9-T2 · Connect the dashboard to the running gateway](../../E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) — Replace static cards with the live projection and provide navigation into one connection at a time.
- [E10-T3 · Deliver the supported browser adapter](../../E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) — Implement the signals proven by the browser experiment using the negotiated capability contract.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Read diagnostic projections keyed by session and connection.
2. Provide request drill-down, console filtering and links between correlated items.
3. Label unsupported, loading, missing and stale evidence separately.
4. Treat captured content as inert display data.
5. Keep the selected item stable as new records arrive.

## Worked example

Select a console error then a correlated response. Verify selection survives arriving records. If the client never supplied DOM data, explain that absence without fabricating an empty DOM tree.

## Acceptance checks

- [ ] **Expected behaviour.** From a dashboard card, find the failed call, read its duration and view the corresponding client state. Keyboard navigation reaches every available panel.
- [ ] **Failure or boundary case.** Switch rapidly between two clients with delayed screenshots. The previous client’s image never appears under the current label. Revoked panels immediately stop displaying live updates.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E11-T3 · Trace a failure across services](../E11-Task-3-Trace-a-failure-across-services/E11-Task-3.md)
- [E12-T2 · Wire supported controls into the inspector](../../E12-Independent-controls-and-device-comparison/E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md)
- [E14-T2 · Build live and historical timeline navigation](../../E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md)

## Reference

[Product specification §§17–20, 29](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/network-waterfall.ts)
