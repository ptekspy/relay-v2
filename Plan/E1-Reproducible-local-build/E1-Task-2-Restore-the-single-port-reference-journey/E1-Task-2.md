# E1-T2 · Restore the single-port reference journey

[Plan](../../README.md) · [E1 · Reproducible local build](../E1.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/cli`, `packages/gateway`, `tests/baseline`

- [ ] Complete and verified

## Result to deliver

Give later routing work a real one-port behaviour to preserve while replacing the architecture.

The initial tree contains the plan and licence. The predecessor provides behaviour to compare with and a public snapshot to consult. Treat its monorepo, lockfile and private infrastructure as separate from this workspace. The useful baseline is one working local journey plus a replay fixture.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E1-T1 · Establish the workspace and verification commands](../E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) — Create the smallest buildable TypeScript workspace that can host a CLI, a browser app and shared contracts.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Start a loopback HTTP fixture on an allocated port.
2. Wire a minimal relay command to a local gateway and verify the paired client receives the fixture page and a JSON response.
3. Recreate a small synthetic replay bundle and check that its event order survives a write and read.
4. Catalogue which upstream gateway and replay assertions apply and which need adaptation.
5. Keep this baseline small enough to run on every change.

## Worked example

Build a fixture that returns “Relay demo” at the root and an object containing number 7 at /api/count. Launch the program as a child process, parse its published destination, then query both paths. Record the actual exit and close sequence.

## Acceptance checks

- [ ] **Expected behaviour.** Run the smoke command through the CLI entry point twice. Compare response bodies, status codes and replay event IDs with fixture expectations and confirm listeners close.
- [ ] **Failure or boundary case.** Try an occupied listener, unavailable target and invalid replay data. Return actionable results, leave unrelated processes running and remove only this run’s temporary resources.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E1-T3 · Build and rehearse an offline installation kit](../E1-Task-3-Build-and-rehearse-an-offline-installation-kit/E1-Task-3.md)
- [E5-T1 · Build a routing table for approved endpoints](../../E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md)

## Reference

[Product specification §§1, 2, 46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/README.md)
