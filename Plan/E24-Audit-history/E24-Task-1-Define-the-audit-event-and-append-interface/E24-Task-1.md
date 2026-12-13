# E24-T1 · Define the audit event and append interface

[Plan](../../README.md) · [E24 · Audit history](../E24.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/audit/schema`

- [ ] Complete and verified

## Result to deliver

Define a durable record of an administrative or collaborative action and its outcome.

Replay describes the application. Audit records describe actions taken inside Relay. Individual audit records are append-only. Whole-session and account retention still apply. Preserve actor attribution while minimizing captured personal data.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T2 · Implement validated contracts and event ordering](../../E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) — Turn the reviewed fixtures into shared types and runtime validation for session snapshots and events.
- [E19-T1 · Define the entitlement matrix and offline rule](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) — Resolve D5 and document the operations allowed under each account, subscription and connectivity state.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Include a unique action ID, actor role and scoped ID, target, session sequence, time, action kind and outcome.
2. Distinguish request, approval and completion.
3. Specify which settings, joins, exports, markers and control changes are recorded.
4. Provide an in-memory append and query adapter for product teams.

## Worked example

Model an export request that fails and a successful retry as distinct action attempts. Link them when useful. The audit fixture should allow a reader to distinguish a request from a completed export.

## Acceptance checks

- [ ] **Expected behaviour.** Serialize a fixture with an observer join, handoff and export. Query by session and actor and explain each result without retaining application payloads.
- [ ] **Failure or boundary case.** Send a duplicate or an event missing a required actor. Reject invalid input explicitly and preserve one immutable record per action outcome.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E21-T2 · Make binding and takeover atomic](../../E21-Reusable-aliases/E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md)
- [E23-T1 · Implement per-connection ownership transitions](../../E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md)
- [E24-T2 · Persist audit events with product actions](../E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md)

## Reference

[Product specification §§42](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/billing/src/audit.ts)
