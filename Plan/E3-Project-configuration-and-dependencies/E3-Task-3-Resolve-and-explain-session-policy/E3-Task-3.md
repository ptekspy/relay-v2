# E3-T3 · Resolve and explain session policy

[Plan](../../README.md) · [E3 · Project configuration and dependencies](../E3.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/config/policy`

- [ ] Complete and verified

## Result to deliver

Produce the final mode, Replay, storage and access settings with a reason for each choice.

Configuration is data loaded from `relay.config.json` in the working directory. Dependencies contribute endpoints and service identity. Only explicitly selected roots participate in session policy resolution. CLI flags override configuration, which overrides defaults.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E3-T2 · Resolve the service graph](../E3-Task-2-Resolve-the-service-graph/E3-Task-2.md) — Expand selections to all reachable services while preserving which names own each endpoint.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Among explicit roots give Remote, enabled Replay, cloud storage and team-only access precedence over their counterparts.
2. Apply explicit flags last within the available permissions.
3. Render provenance for each value, including a dependency whose policy was ignored.
4. Require visible confirmation when exposure or storage expands.
5. Represent unmet requirements as reasons the setup flow can display.

## Worked example

Select a local web root and a remote api root. Make auth a dependency with different storage settings. Show which root chose the mode, why the dependency did not change storage and what happens when the host explicitly chooses local transport.

## Acceptance checks

- [ ] **Expected behaviour.** Compare equivalent mixed commands in opposite root orders. The same policy wins, and a permitted explicit local-storage choice wins over the configured cloud preference.
- [ ] **Failure or boundary case.** Test an offline Remote request, unavailable paid feature and a team restriction. Surface the unresolved choice and preserve the most restrictive applicable access without silently exposing a service.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E4-T1 · Model the setup and approval flow](../../E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md)

## Reference

[Product specification §§8–14](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/args.ts)
