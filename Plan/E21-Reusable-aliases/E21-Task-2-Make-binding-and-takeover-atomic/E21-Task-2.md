# E21-T2 · Make binding and takeover atomic

[Plan](../../README.md) · [E21 · Reusable aliases](../E21.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/aliases/lifecycle`

- [ ] Complete and verified

## Result to deliver

Handle conflicting claims and the spec’s same-machine reauthentication handover as one consistent update.

An alias is an explicit association. Matching a service name alone gives no binding. A pause reserves the target, an end releases the active binding, and a permitted takeover must leave the previous session reachable through its temporary code.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E21-T1 · Define alias reservation and resolution](../E21-Task-1-Define-alias-reservation-and-resolution/E21-Task-1.md) — Create a registry for reusable names, owners, limits and current targets.
- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) — Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.
- [E24-T1 · Define the audit event and append interface](../../E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) — Define a durable record of an administrative or collaborative action and its outcome.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Use a versioned compare-and-set operation for binding changes.
2. Require explicit host confirmation, eligibility and fresh authorization for takeover.
3. Publish the resulting change for audit.
4. Release bindings on confirmed termination and keep them during pause and temporary disconnect.

## Worked example

Pause session A, try an ordinary claim from B, then perform the approved takeover. End A after B succeeds. Resolve the alias again to confirm the old cleanup cannot release B’s binding.

## Acceptance checks

- [ ] **Expected behaviour.** Race two initial claims, then perform an eligible takeover. Exactly one active target resolves and the prior session’s temporary invitation still works.
- [ ] **Failure or boundary case.** Deny a different machine, stale version or cancelled reauthentication. A late shutdown from the old target cannot release the new binding.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E21-T3 · Add alias management to setup and sharing](../E21-Task-3-Add-alias-management-to-setup-and-sharing/E21-Task-3.md)
- [E24-T2 · Persist audit events with product actions](../../E24-Audit-history/E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md)

## Reference

[Product specification §§43–44](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
