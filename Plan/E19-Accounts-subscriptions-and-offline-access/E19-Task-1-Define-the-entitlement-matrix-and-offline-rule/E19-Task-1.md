# E19-T1 · Define the entitlement matrix and offline rule

[Plan](../../README.md) · [E19 · Accounts, subscriptions and offline access](../E19.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `docs/decisions`, `fixtures/accounts`

- [ ] Complete and verified

## Result to deliver

Resolve D5 and document the operations allowed under each account, subscription and connectivity state.

Remote access, Replay and persisted comments are paid capabilities in the product vision. Plan names, prices, quotas and the offline grace period need explicit product ownership. Use synthetic accounts and provider events in development.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T1 · Define identities and versioned fixtures](../../E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) — Write a small language-neutral contract and JSON examples before the runtime and UI diverge.

This task owns [D5](../../Decisions.md). Record the alternatives, observed limits, chosen behaviour and review outcome there. Keep unapproved choices visibly provisional.

## Implementation steps

1. List free local, paid local capture, local history, remote hosting, cloud storage, comments, aliases and team features separately.
2. Propose an offline validity period and transitions for expiry and reconnection.
3. Specify how existing recordings are treated when access changes.
4. Record the accepted policy as data and keep unknown commercial values configurable.

## Worked example

Include a host opening a recording they already own after a subscription expires. Record separate decisions for viewing existing files, starting new captures, export and cloud transfer. Document unresolved prices and limits as policy inputs.

## Acceptance checks

- [ ] **Expected behaviour.** Walk a synthetic account through online activation, disconnection, expiry and restored access. Each operation has an explicit result and user-facing reason.
- [ ] **Failure or boundary case.** Test no prior account, stale subscription state and time moving backwards. Ordinary local transport remains available and indeterminate paid permissions have a documented outcome.

## Evidence and handoff

Include the reviewed examples, the expected outcomes and any limits the next implementer must account for. Record how to reproduce any experiment and distinguish observations from proposals. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E18-T1 · Define the remote link and edge contract](../../E18-Remote-sessions-and-reconnection/E18-Task-1-Define-the-remote-link-and-edge-contract/E18-Task-1.md)
- [E19-T2 · Integrate accounts and subscription changes](../E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md)
- [E24-T1 · Define the audit event and append interface](../../E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md)

## Reference

[Product specification §§2, 25, 48–49](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/billing/src/entitlements.ts)
