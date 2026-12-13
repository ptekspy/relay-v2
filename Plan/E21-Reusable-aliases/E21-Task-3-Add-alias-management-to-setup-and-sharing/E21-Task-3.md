# E21-T3 · Add alias management to setup and sharing

[Plan](../../README.md) · [E21 · Reusable aliases](../E21.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/host/aliases`, `apps/cli/aliases`

- [ ] Complete and verified

## Result to deliver

Let hosts select or move an alias and see exactly where it currently leads.

An alias is an explicit association. Matching a service name alone gives no binding. A pause reserves the target, an end releases the active binding, and a permitted takeover must leave the previous session reachable through its temporary code.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E21-T2 · Make binding and takeover atomic](../E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md) — Handle conflicting claims and the spec’s same-machine reauthentication handover as one consistent update.
- [E18-T2 · Deliver remote routing and hosted setup](../../E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md) — Implement remote startup and transport through the normal wizard, CLI and join experience.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Show reserved and active names, remaining configured allowance, target scope and conflict reasons.
2. Connect saved configuration and both launch surfaces to an explicit binding action.
3. Display ordinary temporary joining options alongside the alias.
4. Refresh after takeover and distinguish a reserved name from an available session.

## Worked example

Display an alias next to a temporary code, then move the alias to a different named service. Both user interfaces must explain where each invitation now leads before a host copies it.

## Acceptance checks

- [ ] **Expected behaviour.** Bind an alias from a saved project, pause, resume and move it to another approved session. Browser and terminal display the same current owner and target.
- [ ] **Failure or boundary case.** Allow an external binding change while the confirmation screen is open. Show the updated target and require a new choice before applying a stale action.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§43–44](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
