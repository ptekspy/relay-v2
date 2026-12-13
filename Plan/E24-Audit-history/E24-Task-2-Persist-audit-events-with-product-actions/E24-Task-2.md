# E24-T2 · Persist audit events with product actions

[Plan](../../README.md) · [E24 · Audit history](../E24.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/audit/store`, `apps/edge/audit`

- [ ] Complete and verified

## Result to deliver

Connect action producers to durable audit storage and prevent phantom success after partial failure.

Replay describes the application. Audit records describe actions taken inside Relay. Individual audit records are append-only. Whole-session and account retention still apply. Preserve actor attribution while minimizing captured personal data.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E24-T1 · Define the audit event and append interface](../E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) — Define a durable record of an administrative or collaborative action and its outcome.
- [E21-T2 · Make binding and takeover atomic](../../E21-Reusable-aliases/E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md) — Handle conflicting claims and the spec’s same-machine reauthentication handover as one consistent update.
- [E22-T3 · Share recordings, search and discussion within a team](../../E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md) — Let permitted teammates inspect the same retained timeline and participate in its comment threads.
- [E23-T1 · Implement per-connection ownership transitions](../../E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md) — Make request, grant, refuse, release and host reclaim atomic transitions with a monotonically increasing revision.
- [E17-T1 · Specify and write a portable ZIP](../../E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) — Export a consistent recording boundary as inspectable files with a versioned manifest.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Couple state changes and pending audit writes through a transaction or durable outbox.
2. Cover joins, control, aliases, pause and resume, policy changes, comments, markers and exports.
3. Deduplicate delivery by action and phase.
4. Expose append and read operations only for individual entries.

## Worked example

Inject a crash after the domain transaction commits but before the outbox acknowledgement. Compare the final domain state and audit rows after two restarts. Exactly one completed event corresponds to the committed action.

## Acceptance checks

- [ ] **Expected behaviour.** Simulate a restart immediately after a successful action. Reconcile pending entries and verify one completed record with the correct actor and target.
- [ ] **Failure or boundary case.** Fail an action after a request was registered and interrupt storage. A failed action never appears as successful and retries preserve the original history.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E24-T3 · Build the audit viewer and retention lifecycle](../E24-Task-3-Build-the-audit-viewer-and-retention-lifecycle/E24-Task-3.md)

## Reference

[Product specification §§42](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/billing/src/audit.ts)
