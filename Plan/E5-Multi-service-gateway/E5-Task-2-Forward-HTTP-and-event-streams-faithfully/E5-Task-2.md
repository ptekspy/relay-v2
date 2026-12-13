# E5-T2 · Forward HTTP and event streams faithfully

[Plan](../../README.md) · [E5 · Multi-service gateway](../E5.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/gateway/http`

- [ ] Complete and verified

## Result to deliver

Preserve the application’s observable HTTP behaviour while proxying browsers and ordinary API clients.

Each approved target has an explicit service and endpoint mapping. The same application build should work directly and through Relay without an SDK. Keep routing separate from connection observation so optional diagnostics cannot stall the application.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E5-T1 · Build a routing table for approved endpoints](../E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) — Translate a resolved service graph into deterministic destinations for the local gateway.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Forward methods, query strings, response status, redirects, repeated headers and binary bodies.
2. Handle browser origin and path semantics explicitly.
3. Stream uploads, downloads and server-sent events with bounded queues.
4. Keep per-client application state isolated and publish minimal timing metadata through the session interface.

## Worked example

Emit three numbered events with a delay between them. Check the first is visible before the server finishes. For binary uploads compare the response checksum with the original bytes without buffering the full stream in the gateway.

## Acceptance checks

- [ ] **Expected behaviour.** Compare direct and relayed requests for redirects, file uploads and incremental SSE messages. Match status, final path and a checksum of binary data. Verify two browser profiles stay independent.
- [ ] **Failure or boundary case.** Cancel an upload, disconnect a slow reader and make one upstream return an error. The remaining clients continue and the cancelled request releases its resources.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E5-T3 · Support WebSockets and development hot reload](../E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md)
- [E9-T2 · Connect the dashboard to the running gateway](../../E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md)

## Reference

[Product specification §§2, 9, 16, 20](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/gateway.ts)
