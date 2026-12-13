# E9-T1 · Project live session data into dashboard rows

[Plan](../../README.md) · [E9 · Live host dashboard](../E9.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/session/views`

- [ ] Complete and verified

## Result to deliver

Define a small host-facing projection that remains accurate as clients arrive, leave or change service.

The original dashboard starts with sample phones. In v2 every card must be attributable to a live connection in the current session. Service health and consumer presence are different signals. A disconnected dashboard has stale information until it resynchronizes.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T3 · Publish snapshots and resumable changes](../../E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) — Supply the single state reducer and subscription interface consumed by live views and recorders.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Derive rows from session state by stable connection ID.
2. Include service, endpoint, observed capabilities, last activity, lifecycle, active error and any known device label.
3. Represent unknown metadata explicitly.
4. Group service status separately from clients and keep ordering stable so updates do not move the selected row.

## Worked example

Publish a frontend outage with two connected consumers. Both cards can remain connected while the frontend health row shows unavailable. Verify that changing the service label never creates a new card.

## Acceptance checks

- [ ] **Expected behaviour.** Feed the snapshot fixture and a stream of join, update and leave events through the projection. Compare it to a projection built from the final snapshot.
- [ ] **Failure or boundary case.** Give two clients identical names, repeat a leave and deliver a delayed update after closure. No closed client reappears and the other client retains its metadata.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E9-T2 · Connect the dashboard to the running gateway](../E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md)

## Reference

[Product specification §§17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/local-web/app/manage/%5Bid%5D/page.tsx)
