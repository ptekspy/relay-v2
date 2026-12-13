# E22-T2 · Implement team-only joining and live observation

[Plan](../../README.md) · [E22 · Team workspaces and observers](../E22.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/host/observers`, `packages/join/team`

- [ ] Complete and verified

## Result to deliver

Apply team membership consistently to session setup, joining and host-side observation.

Hosts, observers and consumers are distinct. An observer can watch without consuming a host seat. Public consumers may remain anonymous, whereas team-only access requires current membership. Shared data always belongs to a specific organisation.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E22-T1 · Define organisations, roles and host allowances](../E22-Task-1-Define-organisations-roles-and-host-allowances/E22-Task-1.md) — Model organisations, invitations, membership, roles, host capacity and billing ownership.
- [E18-T2 · Deliver remote routing and hosted setup](../../E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md) — Implement remote startup and transport through the normal wizard, CLI and join experience.
- [E9-T2 · Connect the dashboard to the running gateway](../../E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) — Replace static cards with the live projection and provide navigation into one connection at a time.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Show the access mode in the invitation summary.
2. Allow voluntary identification for public consumers.
3. Require current membership for team-only sessions and authenticated identity for observers.
4. Give observers a read-only subscription with explicit presence and leave events.
5. Refresh permissions after membership changes.

## Worked example

Join as a public tester, a team consumer and an observer in separate profiles. A team consumer uses the relayed application. An observer sees permitted host diagnostics. Verify these roles stay distinct on reconnect.

## Acceptance checks

- [ ] **Expected behaviour.** Join a team-only session as a member, watch as an observer and confirm no extra host slot is used. An anonymous client can still join a separate public fixture.
- [ ] **Failure or boundary case.** Remove an observer mid-session and attempt to rejoin with an outdated invitation. Evidence delivery stops and the dashboard shows the departure without disrupting other members.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E22-T3 · Share recordings, search and discussion within a team](../E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md)
- [E23-T1 · Implement per-connection ownership transitions](../../E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md)

## Reference

[Product specification §§39, 41, 48](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
