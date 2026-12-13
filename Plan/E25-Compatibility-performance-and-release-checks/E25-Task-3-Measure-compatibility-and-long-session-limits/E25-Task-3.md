# E25-T3 · Measure compatibility and long-session limits

[Plan](../../README.md) · [E25 · Compatibility, performance and release checks](../E25.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `tests/compatibility`, `tools/benchmarks`

- [ ] Complete and verified

## Result to deliver

Establish repeatable latency, memory, recovery and storage measurements for actual supported clients.

This epic runs throughout development. Its early fixtures are available to other epics. The local preview and full launch have separate acceptance steps so paid infrastructure cannot become an accidental prerequisite of the first demo.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E25-T2 · Implement the deterministic chat fixture](../E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md) — Supply an ordinary multi-service application and independent test driver shared by routing, inspection and replay work.
- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) — Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.
- [E14-T3 · Verify synchronized comparison and live isolation](../../E14-Live-rewind-and-playback/E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md) — Reuse the common timeline in the comparison view and prove inspection cannot alter a live client.
- [E7-T3 · Verify independent TCP consumers](../../E7-Ordinary-TCP-clients/E7-Task-3-Verify-independent-TCP-consumers/E7-Task-3.md) — Prove TCP use through the normal join flow and document what a host can inspect.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Run direct and relayed workloads for HTTP, SSE, WebSockets, hot reload and TCP.
2. Measure a sustained recorded session with client churn and repeated seeks.
3. Report platform, versions, seed, duration, throughput, peak memory, frame gaps and bytes per minute.
4. Agree budgets from repeated runs and track trends.

## Worked example

Collect a warm-up run, several measured runs and a recovery run on the same host. Publish median and high-percentile timings beside resource use. Keep observed numbers attached to the exact operating system, hardware and toolchain.

## Acceptance checks

- [ ] **Expected behaviour.** Publish raw measurements and a support matrix with verified combinations, including keyboard-only operation. A second run reproduces the functional outcomes within documented tolerances.
- [ ] **Failure or boundary case.** Include a slow receiver and a saturated recorder. Explain dropped capture, prolonged shutdown or memory growth and mark failing environments as limited until corrected.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T4 · Qualify the offline local preview](../E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md)

## Reference

[Product specification §§46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/testing/src/matrix-runner.ts)
