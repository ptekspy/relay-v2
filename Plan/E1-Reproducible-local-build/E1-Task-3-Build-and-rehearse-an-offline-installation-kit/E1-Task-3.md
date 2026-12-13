# E1-T3 · Build and rehearse an offline installation kit

[Plan](../../README.md) · [E1 · Reproducible local build](../E1.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `tools/offline`, `docs/setup`

- [ ] Complete and verified

## Result to deliver

Produce an offline setup recipe for the baseline on a documented operating system and CPU architecture.

The initial tree contains the plan and licence. The predecessor provides behaviour to compare with and a public snapshot to consult. Treat its monorepo, lockfile and private infrastructure as separate from this workspace. The useful baseline is one working local journey plus a replay fixture.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E1-T2 · Restore the single-port reference journey](../E1-Task-2-Restore-the-single-port-reference-journey/E1-Task-2.md) — Give later routing work a real one-port behaviour to preserve while replacing the architecture.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Inventory the runtime, package cache, native binaries, browser assets and licences actually used by the smoke journey.
2. Create a versioned manifest with checksums and a preparation command that can populate an external kit while online.
3. Restore into a clean environment from that kit and turn off updates and remote font downloads during verification.
4. Keep generated binaries and caches out of source control.

## Worked example

Start with separate preparation and consumption directories. The consumer gets the source checkout, manifest and kit only. Record the dependency that would otherwise cause the first network request, such as a browser binary or native build tool.

## Acceptance checks

- [ ] **Expected behaviour.** With empty user caches and network access disabled except loopback, restore, build and run the baseline. Publish the exact commands, supported platform and measured kit size.
- [ ] **Failure or boundary case.** Remove one archive and corrupt another. Restoration names the missing or invalid input before altering the working install and can resume once the kit is repaired.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T4 · Qualify the offline local preview](../../E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md)

## Reference

[Product specification §§1, 2, 46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/README.md)
