# E22-T1 · Define organisations, roles and host allowances

[Plan](../../README.md) · [E22 · Team workspaces and observers](../E22.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/teams`, `apps/account/teams`

- [ ] Complete and verified

## Result to deliver

Model organisations, invitations, membership, roles, host capacity and billing ownership.

Hosts, observers and consumers are distinct. An observer can watch without consuming a host seat. Public consumers may remain anonymous, whereas team-only access requires current membership. Shared data always belongs to a specific organisation.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E19-T2 · Integrate accounts and subscription changes](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) — Provide a provider-independent account and subscription service for hosts and optional identified consumers.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Write a matrix for administering members, hosting, observing, reviewing history and managing billing.
2. Separate account entitlements from organisation permissions.
3. Apply membership changes atomically and explain allowance exhaustion.
4. Use a synthetic billing adapter and configurable limits.

## Worked example

Use separate account and organisation entitlements for the same person. Record which organisation pays for hosting, who can invite observers and how a host seat is released when the session ends.

## Acceptance checks

- [ ] **Expected behaviour.** Fill all host slots, add an observer and verify the observer consumes none. A permitted administrator can change the organisation plan and inspect the resulting allowance.
- [ ] **Failure or boundary case.** Race two hosts for the last slot, remove the last administrator and repeat an invitation. Enforce the documented invariants and return an actionable reason.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E22-T2 · Implement team-only joining and live observation](../E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md)

## Reference

[Product specification §§39, 41, 48](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
