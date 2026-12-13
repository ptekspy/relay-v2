# E6-T2 · Issue and resolve session invitations

[Plan](../../README.md) · [E6 · Joining and choosing a destination](../E6.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/join`, `packages/gateway/invitations`

- [ ] Complete and verified

## Result to deliver

Implement the agreed selector contract and the lifetime of an ephemeral code.

A session code lives until intentional shutdown. A selector can determine where the client lands, while the access policy controls what the client may use. The meaning of a service suffix and the whole-session landing screen require explicit product decisions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E6-T1 · Decide code scope and landing rules](../E6-Task-1-Decide-code-scope-and-landing-rules/E6-Task-1.md) — Resolve D2 and D3 before the gateway and user interface interpret the same code differently.
- [E5-T1 · Build a routing table for approved endpoints](../../E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) — Translate a resolved service graph into deterministic destinations for the local gateway.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Bind a collision-checked session identifier to the approved routing table.
2. Parse session, service and port selectors as structured input.
3. Use the agreed policy when resolving each one and expose an explicit selection result for ambiguous destinations.
4. Support anonymous public access and an access-policy adapter for restricted sessions.

## Worked example

Model resolution as a result containing session ID, destination and applicable scope. Test a service named api-v2 and a port shared by different hosts. Define how a selector is parsed without truncating names at the second hyphen.

## Acceptance checks

- [ ] **Expected behaviour.** Join the same session twice and receive independent connection IDs. Verify all destinations against the D2 and D3 fixtures, including a named service with two ports.
- [ ] **Failure or boundary case.** Force a code collision and expire a session between lookup and join. Preserve the existing mapping on collision and return an ended state for an expired invitation.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E6-T3 · Deliver QR, code and CLI connection screens](../E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md)
- [E7-T2 · Implement a bounded duplex TCP bridge](../../E7-Ordinary-TCP-clients/E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md)
- [E8-T2 · Recover clients without repeating requests](../../E8-Service-recovery-and-session-lifecycle/E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md)
- [E9-T2 · Connect the dashboard to the running gateway](../../E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md)
- [E21-T1 · Define alias reservation and resolution](../../E21-Reusable-aliases/E21-Task-1-Define-alias-reservation-and-resolution/E21-Task-1.md)

## Reference

[Product specification §§6, 14–16, 41](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/session.ts)
