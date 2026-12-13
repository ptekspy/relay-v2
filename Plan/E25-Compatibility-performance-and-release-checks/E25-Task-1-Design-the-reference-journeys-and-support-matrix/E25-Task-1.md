# E25-T1 · Design the reference journeys and support matrix

[Plan](../../README.md) · [E25 · Compatibility, performance and release checks](../E25.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `docs/verification`, `fixtures/scenarios`

- [ ] Complete and verified

## Result to deliver

Define the reference application, visible milestones and baseline environments before product work fans out.

This epic runs throughout development. Its early fixtures are available to other epics. The local preview and full launch have separate acceptance steps so paid infrastructure cannot become an accidental prerequisite of the first demo.

## Before you start

Ready from the initial planning tree. This task has no prerequisites. Use its proposed area as the starting point and keep any prototype self-contained.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Describe two isolated browser profiles, a frontend, API and update service with authored synthetic records.
2. Define successful delivery, lost delivery, client rendering failure and service outage as distinct scenarios.
3. List signals observable through Relay and facts known only to the test harness.
4. Propose support tiers and performance measurements, marking untested combinations explicitly.

## Worked example

Define a fixture where a service accepts a message, sends an update to A and B, and B fails to display it. Include a second case where B never receives the update so the two diagnoses are distinguishable.

## Acceptance checks

- [ ] **Expected behaviour.** A contributor can identify the expected final view, service states and evidence for each scenario from the document and fixture data alone.
- [ ] **Failure or boundary case.** Include a basic client with no visual capture and an ambiguous missing signal. The expected diagnosis stops at what the available evidence proves.

## Evidence and handoff

Include the reviewed examples, the expected outcomes and any limits the next implementer must account for. Record how to reproduce any experiment and distinguish observations from proposals. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T2 · Implement the deterministic chat fixture](../E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md)

## Reference

[Product specification §§46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/testing/src/matrix-runner.ts)
