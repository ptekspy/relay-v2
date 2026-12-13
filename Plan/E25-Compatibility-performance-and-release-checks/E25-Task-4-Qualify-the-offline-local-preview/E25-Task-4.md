# E25-T4 · Qualify the offline local preview

[Plan](../../README.md) · [E25 · Compatibility, performance and release checks](../E25.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `release/local`, `docs/install`

- [ ] Complete and verified

## Result to deliver

Prove the six-month local target from a clean checkout and an upgrade using only bundled or cached resources.

This epic runs throughout development. Its early fixtures are available to other epics. The local preview and full launch have separate acceptance steps so paid infrastructure cannot become an accidental prerequisite of the first demo.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E1-T3 · Build and rehearse an offline installation kit](../../E1-Reproducible-local-build/E1-Task-3-Build-and-rehearse-an-offline-installation-kit/E1-Task-3.md) — Produce an offline setup recipe for the baseline on a documented operating system and CPU architecture.
- [E4-T4 · Preserve the homepage intro](../../E4-Browser-and-terminal-setup/E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md) — Supply a locally testable public entry and visual regression checks.
- [E9-T3 · Verify dashboard parity during lifecycle changes](../../E9-Live-host-dashboard/E9-Task-3-Verify-dashboard-parity-during-lifecycle-changes/E9-Task-3.md) — Make service and consumer status understandable in a terminal-only session and confirm both host surfaces agree.
- [E17-T3 · Rehearse cross-machine failure handoff](../../E17-Portable-Replay-export-and-import/E17-Task-3-Rehearse-cross-machine-failure-handoff/E17-Task-3.md) — Prove a second developer can diagnose the same issue from the exported ZIP alone.
- [E25-T3 · Measure compatibility and long-session limits](../E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md) — Establish repeatable latency, memory, recovery and storage measurements for actual supported clients.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Refresh the offline kit and exercise real CLI startup, both setup surfaces and join options.
2. Run the two-client failure, service restart, live rewind, annotated search and ZIP handoff.
3. Record schema upgrade and rollback behaviour.
4. Use the explicit test entitlement for paid previews and label its scope in the release notes.

Compare the locally served public homepage with the [desktop and phone sequence](../../references/homepage/README.md). Attach first-visit and docking evidence. Verify same-tab reload, Skip, Replay and reduced motion. The demo must work without any backend and stay off direct setup and invitation routes.

## Worked example

Have the receiving profile reconstruct one reported issue using only the exported ZIP and installed binaries. Record which step, if any, unexpectedly tried to contact an external host. Recheck that imported views dispatch zero commands.

## Acceptance checks

- [ ] **Expected behaviour.** Repeat on a fresh profile with outbound networking disabled. Record build revision, commands, supported environments, test evidence and any limits. Confirm old compatible recordings still open.
- [ ] **Failure or boundary case.** Interrupt an upgrade and open an unsupported recording. Preserve readable data and report recovery steps. Make release claims only for combinations exercised by the run.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T5 · Qualify Remote and Teams for launch](../E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/testing/src/matrix-runner.ts)
