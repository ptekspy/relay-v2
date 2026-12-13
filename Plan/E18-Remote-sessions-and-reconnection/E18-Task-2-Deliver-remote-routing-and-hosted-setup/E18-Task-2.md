# E18-T2 · Deliver remote routing and hosted setup

[Plan](../../README.md) · [E18 · Remote sessions and reconnection](../E18.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/edge`, `apps/host/remote`

- [ ] Complete and verified

## Result to deliver

Implement remote startup and transport through the normal wizard, CLI and join experience.

The same session and routing semantics apply locally and remotely. Start with an isolated host, edge and receiver over loopback. External interoperability and public availability require separate release evidence. The local path must work when the edge is absent.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E18-T1 · Define the remote link and edge contract](../E18-Task-1-Define-the-remote-link-and-edge-contract/E18-Task-1.md) — Specify how an approved host advertises a session and clients resolve its selected endpoints through an edge.
- [E19-T2 · Integrate accounts and subscription changes](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) — Provide a provider-independent account and subscription service for hosts and optional identified consumers.
- [E6-T3 · Deliver QR, code and CLI connection screens](../../E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) — Publish the approved destinations consistently to browser, mobile and command-line users.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Check the host’s subscription and approved routes before advertising anything.
2. Route HTTP, updates and generic TCP through separately bounded channels.
3. Show edge state and client status on the existing dashboard.
4. Keep endpoint mappings scoped to the active session and release them on shutdown.

## Worked example

Choose Remote in the wizard with a test account, then use a separate clean profile to join. Verify an unavailable remote choice requires an explicit new decision before any local sharing starts.

## Acceptance checks

- [ ] **Expected behaviour.** Run host, edge and two consumers as isolated processes using synthetic accounts. Compare direct and remote fixture outputs and confirm ordinary local startup still works with the edge stopped.
- [ ] **Failure or boundary case.** Disconnect a slow client and withdraw host access. Recover resources, communicate the correct reason and stop new paid operations when the entitlement ends.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E18-T3 · Resume remote sessions after an outage](../E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md)
- [E21-T3 · Add alias management to setup and sharing](../../E21-Reusable-aliases/E21-Task-3-Add-alias-management-to-setup-and-sharing/E21-Task-3.md)
- [E22-T2 · Implement team-only joining and live observation](../../E22-Team-workspaces-and-observers/E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md)

## Reference

[Product specification §§2, 22](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/adr/ADR-001-relay-local-vs-remote.md)
