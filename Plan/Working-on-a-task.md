# Working on a task

[Plan](README.md) · [Task index](Tasks.md) · [Decisions](Decisions.md)

You can enter this plan through any task. Each file describes one change, names the inputs it needs and links to work that consumes its output. The initial commit contains documentation. Proposed paths describe future ownership and may move as the code takes shape.

## Find work that is ready

1. Open the task and read its result, example and two acceptance checks. Check the first checkbox and inspect the current branch for an existing implementation.
2. Follow each prerequisite. Confirm its output exists and passes in this checkout. A verified equivalent satisfies the dependency. If work is missing, pick up the earliest unfinished prerequisite or exercise your side of an agreed interface against a fixture.
3. Check open changes and tell the other contributors which task and files you own. Use a branch or separate worktree for simultaneous edits. For an open product choice, follow the linked owner task and record the proposed and accepted behaviour distinctly.
4. Run the relevant checks through the public entry point. Mark each acceptance item in the task file when supported by evidence. Use the top checkbox only after the real prerequisites are integrated and the joined behaviour passes.
5. In the handoff, include the revision or change link, commands and environment, observed result and any limits. Describe changes to shared interfaces and notify the owners of direct dependants. Keep the task ID stable if you rename a folder and update all incoming links.

## Coordinate concurrent changes

Give one contributor ownership of the shared types, fixture versions and lockfile at a time. Other contributors consume that revision and propose changes to its owner. Per-task prerequisite links determine readiness. The order of epic numbers and the roadmap months are for navigation.

Use separate disposable storage locations, ephemeral listener ports and synthetic accounts for parallel runs. Terminate only processes your run owns. Identify which interfaces were simulated and which were exercised end to end. Before merging, replay the same example against the real producer and consumer.

## Shared scenario

[E25-T2 · Implement the deterministic chat fixture](E25-Compatibility-performance-and-release-checks/E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md) defines an ordinary chat frontend, API and update service. Use separate browser profiles A and B with synthetic message M42. The API accepts the message, the update service delivers it and each client may or may not display it. A controlled test driver can distinguish a delivery failure from a rendering failure.

Relay reports evidence it can observe. The fixture’s independent truth log is for verification. Preserve source identity, capture time, session order and explicit gaps so a developer can tell a confirmed event from a likely association. Never treat a missing screen capture as proof of failed delivery.

## Product constraints

- Keep the relayed application unchanged. Negotiate capabilities per connection and respect revocation.
- Keep local sharing usable offline without an account. Use synthetic feature grants for paid preview journeys. Production entitlement decisions belong to [E19 · Accounts, subscriptions and offline access](E19-Accounts-subscriptions-and-offline-access/E19.md).
- Give historical views an inert data source. Seeking, searching or opening an archive cannot drive a live client.
- Minimize collected evidence. Mask private fields before publishing, skip unsafe frames and retain the reason for a gap.
- Use public predecessor references to understand intent and behaviour. Inspect the licence and applicable notices before reusing individual files. Keep private infrastructure, customer records, credentials and build caches outside the repository.

## Verification sequence

Use the current checkout’s documented commands from [E1-T1](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md). Start with the focused regression, then run the containing epic’s demo and any affected downstream journeys. The earliest design tasks can use reviewed fixtures and standalone experiments before those commands exist. Document new prerequisites and the exact invocation.

Local acceptance ends at [E25-T4 · Qualify the offline local preview](E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md). Full launch ends at [E25-T5 · Qualify Remote and Teams for launch](E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md). At release time revisit the entire dependency chain, record the environment and publish only support claims that the evidence substantiates.
