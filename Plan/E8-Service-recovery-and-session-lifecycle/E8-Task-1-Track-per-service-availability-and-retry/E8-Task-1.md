# E8-T1 · Track per-service availability and retry

[Plan](../../README.md) · [E8 · Service recovery and session lifecycle](../E8.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/session/availability`

- [ ] Complete and verified

## Result to deliver

Start the session even when one or more selected targets are late and report recovery per endpoint.

Service availability, session state and consumer connectivity are independent. A retry may restore reachability but cannot guarantee an interrupted request or raw stream completed. Teardown must release only resources owned by the session.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E5-T1 · Build a routing table for approved endpoints](../../E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) — Translate a resolved service graph into deterministic destinations for the local gateway.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Implement a cancellable availability monitor with bounded backoff and continued retries until shutdown.
2. Publish transitions only when state changes and expose a useful waiting indicator.
3. Keep the configured service identity even if every target is temporarily absent.
4. Use fake time to test long outages.

## Worked example

Record the state sequence for a target first observed as unavailable, then available, then unavailable twice. Report one transition for each genuine change. Track the next scheduled retry as a separate value from service state.

## Acceptance checks

- [ ] **Expected behaviour.** Start a frontend before its API. The frontend serves immediately, the API shows waiting and becomes available under the original identifier when its fixture starts.
- [ ] **Failure or boundary case.** Alternate rapid restarts and delayed probe responses. An obsolete probe cannot overwrite newer state. Stopping the session cancels all timers and pending transitions.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E8-T2 · Recover clients without repeating requests](../E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md)
- [E9-T2 · Connect the dashboard to the running gateway](../../E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md)

## Reference

[Product specification §§21–24](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/test/e2e/user-journeys/journey-09-target-outage.test.ts)
