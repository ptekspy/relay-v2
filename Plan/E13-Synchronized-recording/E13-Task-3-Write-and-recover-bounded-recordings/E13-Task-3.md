# E13-T3 · Write and recover bounded recordings

[Plan](../../README.md) · [E13 · Synchronized recording](../E13.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/recording/writer`

- [ ] Complete and verified

## Result to deliver

Capture the live session to bounded, recoverable local segments and finish with a consistent manifest.

Use the session sequence for deterministic playback and preserve each source clock for interpretation. Concurrent events may have uncertain real-world order. Redaction happens before durable writes and recording is explicitly enabled. Capture gaps, revocation and resource limits belong in the history.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E13-T2 · Align concurrent sources and identify gaps](../E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md) — Merge service and client observations into a stable timeline without claiming impossible timing precision.
- [E10-T3 · Deliver the supported browser adapter](../../E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) — Implement the signals proven by the browser experiment using the negotiated capability contract.
- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) — Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Subscribe while recording is permitted, sanitize observations, batch events and store media by durable reference.
2. Flush checkpoints, atomically publish the last readable boundary and document queue limits.
3. On restart recover complete segments and mark interrupted tails.
4. Keep gateway traffic independent from recorder throughput.

## Worked example

Stop the writer between committing a segment and publishing its manifest. Reopen from disk and enumerate readable sequences. Any unreferenced media should be recoverable or safely reclaimable without harming an active recording.

## Acceptance checks

- [ ] **Expected behaviour.** Capture the live journey, finalize it, reopen it and compare event IDs and asset references with the source log. Record bytes written and peak queue size.
- [ ] **Failure or boundary case.** Simulate disk exhaustion, an interrupted write and permission loss. Stop or degrade capture visibly, preserve the last valid prefix and verify revoked data never reaches a file.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E14-T1 · Reconstruct state at an arbitrary cursor](../../E14-Live-rewind-and-playback/E14-Task-1-Reconstruct-state-at-an-arbitrary-cursor/E14-Task-1.md)
- [E16-T1 · Catalogue local sessions and retention](../../E16-Local-history-and-search/E16-Task-1-Catalogue-local-sessions-and-retention/E16-Task-1.md)
- [E17-T1 · Specify and write a portable ZIP](../../E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md)
- [E18-T3 · Resume remote sessions after an outage](../../E18-Remote-sessions-and-reconnection/E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md)
- [E19-T3 · Enforce paid features consistently offline and online](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md)

## Reference

[Product specification §§25–29, 34](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/recording/src/types.ts)
