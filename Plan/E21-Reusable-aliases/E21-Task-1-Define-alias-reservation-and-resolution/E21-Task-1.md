# E21-T1 · Define alias reservation and resolution

[Plan](../../README.md) · [E21 · Reusable aliases](../E21.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/aliases`

- [ ] Complete and verified

## Result to deliver

Create a registry for reusable names, owners, limits and current targets.

An alias is an explicit association. Matching a service name alone gives no binding. A pause reserves the target, an end releases the active binding, and a permitted takeover must leave the previous session reachable through its temporary code.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E6-T2 · Issue and resolve session invitations](../../E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) — Implement the agreed selector contract and the lifetime of an ephemeral code.
- [E19-T2 · Integrate accounts and subscription changes](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) — Provide a provider-independent account and subscription service for hosts and optional identified consumers.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Document normalization, reserved names, ownership scope and quota rules as configuration.
2. Separate the owner’s reservation from the current active binding.
3. Resolve a bound session or service through the existing destination and access policy.
4. Return actionable results for missing, inactive and conflicting names.

## Worked example

Configure an allowance of one in a test environment. Reuse a reserved alias after the previous session ends and verify it still consumes only one allowance. Treat this number solely as a fixture value.

## Acceptance checks

- [ ] **Expected behaviour.** Reserve a name, bind it to a service and resolve it from a client. A similarly named session remains unrelated until explicitly selected.
- [ ] **Failure or boundary case.** Submit two spellings that normalize to the same name and exceed a test quota. Preserve one reservation and keep the current target unchanged.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E21-T2 · Make binding and takeover atomic](../E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md)

## Reference

[Product specification §§43–44](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
