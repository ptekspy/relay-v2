# E9-T2 · Connect the dashboard to the running gateway

[Plan](../../README.md) · [E9 · Live host dashboard](../E9.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/dashboard`

- [ ] Complete and verified

## Result to deliver

Replace static cards with the live projection and provide navigation into one connection at a time.

The original dashboard starts with sample phones. In v2 every card must be attributable to a live connection in the current session. Service health and consumer presence are different signals. A disconnected dashboard has stale information until it resynchronizes.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E9-T1 · Project live session data into dashboard rows](../E9-Task-1-Project-live-session-data-into-dashboard-rows/E9-Task-1.md) — Define a small host-facing projection that remains accurate as clients arrive, leave or change service.
- [E5-T2 · Forward HTTP and event streams faithfully](../../E5-Multi-service-gateway/E5-Task-2-Forward-HTTP-and-event-streams-faithfully/E5-Task-2.md) — Preserve the application’s observable HTTP behaviour while proxying browsers and ordinary API clients.
- [E6-T2 · Issue and resolve session invitations](../../E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) — Implement the agreed selector contract and the lifetime of an ephemeral code.
- [E8-T1 · Track per-service availability and retry](../../E8-Service-recovery-and-session-lifecycle/E8-Task-1-Track-per-service-availability-and-retry/E8-Task-1.md) — Start the session even when one or more selected targets are late and report recovery per endpoint.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Load a snapshot, subscribe from its cursor and reconcile changes.
2. Display empty, connecting, waiting, active and stale states.
3. Keep keyboard focus and selected connection stable during updates.
4. Provide an accessible service filter, counts and a detail route carrying the session and connection IDs.

## Worked example

Keep one card selected while another client repeatedly joins and leaves. Exercise a tablet-width viewport and keyboard navigation. Check the detail link after reconnection retains the selected stable ID.

## Acceptance checks

- [ ] **Expected behaviour.** Open two real browser clients. Check that service and client counts, live state and selected details reflect their independent actions without reloading.
- [ ] **Failure or boundary case.** Drop the dashboard link, let its cursor expire and reconnect. Stale state is visibly marked, then replaced by a clean snapshot without duplicate cards or phantom devices.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E7-T3 · Verify independent TCP consumers](../../E7-Ordinary-TCP-clients/E7-Task-3-Verify-independent-TCP-consumers/E7-Task-3.md)
- [E9-T3 · Verify dashboard parity during lifecycle changes](../E9-Task-3-Verify-dashboard-parity-during-lifecycle-changes/E9-Task-3.md)
- [E11-T2 · Build the live connection detail view](../../E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md)
- [E22-T2 · Implement team-only joining and live observation](../../E22-Team-workspaces-and-observers/E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md)

## Reference

[Product specification §§17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/local-web/app/manage/%5Bid%5D/page.tsx)
