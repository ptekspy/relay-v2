# E3-T2 · Resolve the service graph

[Plan](../../README.md) · [E3 · Project configuration and dependencies](../E3.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/config/resolver`

- [ ] Complete and verified

## Result to deliver

Expand selections to all reachable services while preserving which names own each endpoint.

Configuration is data loaded from `relay.config.json` in the working directory. Dependencies contribute endpoints and service identity. Only explicitly selected roots participate in session policy resolution. CLI flags override configuration, which overrides defaults.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E3-T1 · Parse ports, names and saved projects](../E3-Task-1-Parse-ports-names-and-saved-projects/E3-Task-1.md) — Replace single-port parsing with typed input for bare relay, several ports, named services and mixed selections.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Traverse transitive dependencies with a visited set.
2. Keep explicit roots in command order and define deterministic ordering for dependencies.
3. Deduplicate equivalent host, port and transport tuples while retaining service memberships and default destinations.
4. Resolve alternate hosts before deduplication.
5. Return a plan suitable for both the wizard and router.

## Worked example

Use web → api and web → events, with api → shared, events → shared and shared → web. Preserve the dependency edges for display, including the edge that closes the cycle. Bind the shared endpoint once.

## Acceptance checks

- [ ] **Expected behaviour.** Use a diamond graph with a cycle back to the root and a repeated raw port. Assert unique listeners, preserved service labels and identical output on repeated runs.
- [ ] **Failure or boundary case.** A missing dependency reports its path from the root. Two hosts using the same port stay distinct. A cycle terminates without discarding an explicitly selected root.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E3-T3 · Resolve and explain session policy](../E3-Task-3-Resolve-and-explain-session-policy/E3-Task-3.md)
- [E5-T1 · Build a routing table for approved endpoints](../../E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md)

## Reference

[Product specification §§8–14](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/args.ts)
