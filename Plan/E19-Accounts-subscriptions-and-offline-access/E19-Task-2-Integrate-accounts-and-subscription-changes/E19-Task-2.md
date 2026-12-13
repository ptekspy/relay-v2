# E19-T2 · Integrate accounts and subscription changes

[Plan](../../README.md) · [E19 · Accounts, subscriptions and offline access](../E19.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/accounts`, `apps/account`

- [ ] Complete and verified

## Result to deliver

Provide a provider-independent account and subscription service for hosts and optional identified consumers.

Remote access, Replay and persisted comments are paid capabilities in the product vision. Plan names, prices, quotas and the offline grace period need explicit product ownership. Use synthetic accounts and provider events in development.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E19-T1 · Define the entitlement matrix and offline rule](../E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) — Resolve D5 and document the operations allowed under each account, subscription and connectivity state.
- [E4-T1 · Model the setup and approval flow](../../E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) — Define the states from discovering configuration through approval, session launch and the connection screen.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Separate authentication state from feature decisions.
2. Implement subscription lifecycle updates, plan selection, cancellation and recovery behind test adapters.
3. Reconcile repeated or delayed provider events using their identity and authoritative revision.
4. Expose pending, denied, active and expired results to setup.

## Worked example

Model paused payment processing, cancellation at term end and immediate revocation separately. Apply the same authoritative event twice, followed by an earlier event. Entitlements reflect the latest effective state at the test clock.

## Acceptance checks

- [ ] **Expected behaviour.** Drive start, upgrade, cancellation and renewal with a synthetic provider and clock. Hosts see the matching entitlement change and anonymous local users proceed without registration.
- [ ] **Failure or boundary case.** Deliver events twice and out of order. The latest authoritative decision wins, no duplicate purchase occurs and an unavailable provider produces a recoverable pending state.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E18-T2 · Deliver remote routing and hosted setup](../../E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md)
- [E19-T3 · Enforce paid features consistently offline and online](../E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md)
- [E21-T1 · Define alias reservation and resolution](../../E21-Reusable-aliases/E21-Task-1-Define-alias-reservation-and-resolution/E21-Task-1.md)
- [E22-T1 · Define organisations, roles and host allowances](../../E22-Team-workspaces-and-observers/E22-Task-1-Define-organisations-roles-and-host-allowances/E22-Task-1.md)

## Reference

[Product specification §§2, 25, 48–49](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/billing/src/entitlements.ts)
