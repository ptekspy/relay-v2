# E13-T2 · Align concurrent sources and identify gaps

[Plan](../../README.md) · [E13 · Synchronized recording](../E13.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/recording/order`

- [ ] Complete and verified

## Result to deliver

Merge service and client observations into a stable timeline without claiming impossible timing precision.

Use the session sequence for deterministic playback and preserve each source clock for interpretation. Concurrent events may have uncertain real-world order. Redaction happens before durable writes and recording is explicitly enabled. Capture gaps, revocation and resource limits belong in the history.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E13-T1 · Define the recording format and capture policy](../E13-Task-1-Define-the-recording-format-and-capture-policy/E13-Task-1.md) — Specify a versioned manifest, appendable events, checkpoints and media references for a portable recording.
- [E11-T1 · Collect request and response diagnostics](../../E11-Connection-inspector/E11-Task-1-Collect-request-and-response-diagnostics/E11-Task-1.md) — Produce bounded, sanitized request and stream metadata for live inspection and later recording.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Retain capture time and authoritative arrival order.
2. Estimate offset only when synchronization samples exist.
3. Deduplicate by producer epoch and sequence, represent skipped ranges and define how late evidence changes an already displayed interval.
4. Write a deterministic fixture with two drifting clocks and a restarted producer.

## Worked example

Simulate client B running 200 ms ahead. Delay B’s route update until after a server error is committed. Preserve both source time and authoritative order and show how a linked action differs from a merely adjacent event.

## Acceptance checks

- [ ] **Expected behaviour.** Deliver duplicates and reorder source arrivals. Rebuilding twice from the same authoritative log yields identical ordering, gap annotations and correlation links.
- [ ] **Failure or boundary case.** Remove synchronization samples and a frame. The timeline shows timing uncertainty and the missing interval without inferring a causal chain from wall-clock proximity.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E13-T3 · Write and recover bounded recordings](../E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md)
- [E15-T1 · Generate and filter automatic markers](../../E15-Markers-notes-and-tester-comments/E15-Task-1-Generate-and-filter-automatic-markers/E15-Task-1.md)

## Reference

[Product specification §§25–29, 34](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/recording/src/types.ts)
