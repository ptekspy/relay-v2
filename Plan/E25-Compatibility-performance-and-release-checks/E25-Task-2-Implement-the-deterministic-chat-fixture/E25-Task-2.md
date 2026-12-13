# E25-T2 · Implement the deterministic chat fixture

[Plan](../../README.md) · [E25 · Compatibility, performance and release checks](../E25.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `examples/chat`, `tests/journeys`

- [ ] Complete and verified

## Result to deliver

Supply an ordinary multi-service application and independent test driver shared by routing, inspection and replay work.

This epic runs throughout development. Its early fixtures are available to other epics. The local preview and full launch have separate acceptance steps so paid infrastructure cannot become an accidental prerequisite of the first demo.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E25-T1 · Design the reference journeys and support matrix](../E25-Task-1-Design-the-reference-journeys-and-support-matrix/E25-Task-1.md) — Define the reference application, visible milestones and baseline environments before product work fans out.
- [E1-T1 · Establish the workspace and verification commands](../../E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) — Create the smallest buildable TypeScript workspace that can host a CLI, a browser app and shared contracts.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Run three services on assigned loopback ports and expose a readiness signal.
2. Use synthetic message IDs and a controllable delivery schedule.
3. Inject dropped updates or display failures through fixture controls.
4. Keep the reference application independent of Relay.
5. Collect a separate truth log for assertions and clean up processes on cancellation.

## Worked example

Provide controls for seed, logical clock and failure mode through the driver. Emit a synthetic operation ID from the fixture’s ordinary responses. Compare direct and relayed runs using that ID even when ephemeral ports differ.

## Acceptance checks

- [ ] **Expected behaviour.** Run direct successful and failing journeys twice with the same seed. Browser state and expected delivery IDs match, and the driver can later target a Relay address.
- [ ] **Failure or boundary case.** Restart the API and hold one client offline. The fixture reports the distinct causes and removes all owned listeners at exit without requiring cloud services.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E11-T3 · Trace a failure across services](../../E11-Connection-inspector/E11-Task-3-Trace-a-failure-across-services/E11-Task-3.md)
- [E25-T3 · Measure compatibility and long-session limits](../E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md)

## Reference

[Product specification §§46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/testing/src/matrix-runner.ts)
