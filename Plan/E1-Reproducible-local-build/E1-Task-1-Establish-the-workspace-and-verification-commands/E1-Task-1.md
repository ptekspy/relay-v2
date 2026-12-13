# E1-T1 · Establish the workspace and verification commands

[Plan](../../README.md) · [E1 · Reproducible local build](../E1.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `workspace root`, `tools/`

- [ ] Complete and verified

## Result to deliver

Create the smallest buildable TypeScript workspace that can host a CLI, a browser app and shared contracts.

The initial tree contains the plan and licence. The predecessor provides behaviour to compare with and a public snapshot to consult. Treat its monorepo, lockfile and private infrastructure as separate from this workspace. The useful baseline is one working local journey plus a replay fixture.

## Before you start

Ready from the initial planning tree. This task has no prerequisites. Use its proposed area as the starting point and keep any prototype self-contained.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

The [workspace](../../../package.json) and [root commands](../../../README.md) now support the homepage. Extend the existing pnpm and Turbo setup. The CLI entry, smoke command and full acceptance checks remain open.

## Implementation steps

1. Inspect the root before scaffolding.
2. Write down a supported Node version and one package manager with a matching frozen lockfile.
3. Give the root stable commands for build, typecheck, test and smoke, and document each command in the README.
4. Include one executable CLI entry with help and a failing exit code for invalid input.
5. Record the source and licence of any material reused from the pinned predecessor and retain applicable notices.

## Worked example

Use the root package to make one command invoke the same checks a contributor runs locally. Record exact runtime and manager versions, supported operating systems and cache location. The predecessor used Node 24 and Bun 1.4.0. Measure compatibility before carrying those constraints forward.

## Acceptance checks

- [ ] **Expected behaviour.** Clone to an empty directory with a space in its name, install using the pinned manager and run every documented command. Help exits successfully and the lockfile stays byte-identical.
- [ ] **Failure or boundary case.** Try a missing runtime and a deliberately stale lockfile in a disposable checkout. Setup reports how to recover and never silently changes versions or relies on a global compiler.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E1-T2 · Restore the single-port reference journey](../E1-Task-2-Restore-the-single-port-reference-journey/E1-Task-2.md)
- [E2-T2 · Implement validated contracts and event ordering](../../E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md)
- [E3-T1 · Parse ports, names and saved projects](../../E3-Project-configuration-and-dependencies/E3-Task-1-Parse-ports-names-and-saved-projects/E3-Task-1.md)
- [E4-T4 · Preserve the homepage intro](../../E4-Browser-and-terminal-setup/E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md)
- [E25-T2 · Implement the deterministic chat fixture](../../E25-Compatibility-performance-and-release-checks/E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md)

## Reference

[Product specification §§1, 2, 46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/README.md)
