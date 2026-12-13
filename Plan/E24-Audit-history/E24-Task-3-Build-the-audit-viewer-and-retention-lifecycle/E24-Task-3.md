# E24-T3 · Build the audit viewer and retention lifecycle

[Plan](../../README.md) · [E24 · Audit history](../E24.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/host/audit`, `packages/audit/retention`

- [ ] Complete and verified

## Result to deliver

Provide an authorised view of action history and apply whole-session or account retention consistently.

Replay describes the application. Audit records describe actions taken inside Relay. Individual audit records are append-only. Whole-session and account retention still apply. Preserve actor attribution while minimizing captured personal data.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E24-T2 · Persist audit events with product actions](../E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md) — Connect action producers to durable audit storage and prevent phantom success after partial failure.
- [E20-T3 · Apply quotas, retention and deletion](../../E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) — Make whole-session expiry and deletion reliable across manifests, objects, indexes and incomplete uploads.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Filter by actor, time, action and target with stable pagination.
2. Link to a Replay cursor only where retained evidence and read permissions exist.
3. Display unknown actors and removed recordings clearly.
4. Implement policy-driven deletion for complete retention units and derived indexes.

## Worked example

Let a retained audit entry refer to a recording that has already expired. The actor and action remain understandable under the retention policy, with an explicit unavailable indication for the Replay link.

## Acceptance checks

- [ ] **Expected behaviour.** Inspect the full handover and export sequence in time order. Expire one session and verify its audit history disappears as a unit while another survives.
- [ ] **Failure or boundary case.** Attempt an individual edit or removal through the application interface and open a removed Replay. Entries remain immutable and missing evidence is explained.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§42](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/billing/src/audit.ts)
