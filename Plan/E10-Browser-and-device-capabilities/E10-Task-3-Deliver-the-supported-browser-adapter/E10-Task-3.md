# E10-T3 · Deliver the supported browser adapter

[Plan](../../README.md) · [E10 · Browser and device capabilities](../E10.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/browser-adapter`

- [ ] Complete and verified

## Result to deliver

Implement the signals proven by the browser experiment using the negotiated capability contract.

Access varies by client, browser and permission. Transport activity alone is useful. An explicitly enabled browser adapter may supply higher detail. Keep the capability list accurate across grant, navigation, revocation and disconnect.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E10-T2 · Negotiate and revoke client capabilities](../E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) — Give each live connection a versioned capability set that the host can query and subscribe to.
- [E5-T3 · Support WebSockets and development hot reload](../../E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) — Keep bidirectional application traffic and framework live updates working alongside ordinary page requests.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Trace route changes, console entries and optional DOM or visual snapshots to a connection and capture time.
2. Bound work per event and redact sensitive input before publishing or persisting it.
3. Provide clear enable, disable and teardown behaviour.
4. Keep any platform-specific operations behind the same capability boundary.

## Worked example

Use a demo page with an input marked private and a changing route. Inspect the emitted frame as well as structured data. Where an image cannot be masked reliably, omit it and send the corresponding unavailable reason.

## Acceptance checks

- [ ] **Expected behaviour.** On an unchanged test app, trigger an error and navigate. Match the received evidence to that browser and confirm the page still hot-reloads.
- [ ] **Failure or boundary case.** Deny capture, close a tab during a snapshot and submit a synthetic masked field. Report gaps explicitly and verify masked content is absent from all resulting evidence.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E10-T4 · Connect an opt-in Android receiver](../E10-Task-4-Connect-an-opt-in-Android-receiver/E10-Task-4.md)
- [E11-T2 · Build the live connection detail view](../../E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md)
- [E13-T3 · Write and recover bounded recordings](../../E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md)
- [E15-T3 · Anchor tester threads to captured evidence](../../E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md)

## Reference

[Product specification §§2, 17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/capabilities/src/index.ts)
