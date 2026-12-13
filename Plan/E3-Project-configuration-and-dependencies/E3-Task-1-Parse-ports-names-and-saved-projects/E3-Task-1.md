# E3-T1 · Parse ports, names and saved projects

[Plan](../../README.md) · [E3 · Project configuration and dependencies](../E3.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/config`, `apps/cli/args`

- [ ] Complete and verified

## Result to deliver

Replace single-port parsing with typed input for bare relay, several ports, named services and mixed selections.

Configuration is data loaded from `relay.config.json` in the working directory. Dependencies contribute endpoints and service identity. Only explicitly selected roots participate in session policy resolution. CLI flags override configuration, which overrides defaults.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E1-T1 · Establish the workspace and verification commands](../../E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) — Create the smallest buildable TypeScript workspace that can host a CLI, a browser app and shared contracts.
- [E2-T2 · Implement validated contracts and event ordering](../../E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) — Turn the reviewed fixtures into shared types and runtime validation for session snapshots and events.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Define a versioned configuration shape for services, host, ports, dependencies, default destination, metadata and optional session settings.
2. Parse all positional arguments.
3. Distinguish service names from port literals and explain ambiguous names.
4. Resolve the working directory explicitly and return structured errors with the offending field.
5. Keep reading and validation separate from opening listeners.

## Worked example

Put a default service called web in a nested example directory. Invoke Relay from that directory, a sibling with no configuration and an explicit raw-port invocation. Document exactly which file was read and which defaults applied.

## Acceptance checks

- [ ] **Expected behaviour.** Cover `relay 3000 4000 5000`, `relay frontend 5000` and bare relay with a valid saved default. Each produces the expected input list in stable order.
- [ ] **Failure or boundary case.** Test malformed JSON, missing configuration, out-of-range ports and a default port outside its service. Bare relay with no configuration offers guided setup. Invalid explicit inputs open nothing.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E3-T2 · Resolve the service graph](../E3-Task-2-Resolve-the-service-graph/E3-Task-2.md)

## Reference

[Product specification §§8–14](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/args.ts)
