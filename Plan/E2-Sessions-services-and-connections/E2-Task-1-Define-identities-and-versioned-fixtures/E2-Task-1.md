# E2-T1 · Define identities and versioned fixtures

[Plan](../../README.md) · [E2 · Sessions, services and connections](../E2.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `docs/contracts`, `fixtures/contracts`

- [ ] Complete and verified

## Result to deliver

Write a small language-neutral contract and JSON examples before the runtime and UI diverge.

A session owns named services and independent connections. A service can have several endpoints and an endpoint can belong to several services. An observer watches the host side. Stable identity and ordered changes matter more than labels that happen to look unique.

## Before you start

Ready from the initial planning tree. This task has no prerequisites. Use its proposed area as the starting point and keep any prototype self-contained.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Model session, service, endpoint, connection and observer identifiers, their relationships, lifecycle states and capability names.
2. Specify which identifiers survive a transient disconnect and which expire on intentional termination.
3. Include a complete session snapshot and event examples carrying session, source, source sequence, time, kind and schema version.
4. Write a compatibility rule for optional additions and unknown versions.
5. The initial output can be reviewed directly as documents and fixtures.

## Worked example

Draw the object graph for session S1 with Web and API services and two browser clients A and B. Include a sample observer O who views S1. Each object should be traceable through a rename without joining records by display label.

## Acceptance checks

- [ ] **Expected behaviour.** Trace two clients that share a display name but use different services. Resolve each example by ID, including one endpoint referenced by two services, and show the observer separately.
- [ ] **Failure or boundary case.** Include counterexamples for an unknown required version, duplicate identity and a connection referencing another session. Explain which boundary rejects each and why an optional field can be ignored.

## Evidence and handoff

Include the reviewed examples, the expected outcomes and any limits the next implementer must account for. Record how to reproduce any experiment and distinguish observations from proposals. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E2-T2 · Implement validated contracts and event ordering](../E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md)
- [E6-T1 · Decide code scope and landing rules](../../E6-Joining-and-choosing-a-destination/E6-Task-1-Decide-code-scope-and-landing-rules/E6-Task-1.md)
- [E7-T1 · Choose the ordinary client connection flow](../../E7-Ordinary-TCP-clients/E7-Task-1-Choose-the-ordinary-client-connection-flow/E7-Task-1.md)
- [E19-T1 · Define the entitlement matrix and offline rule](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md)

## Reference

[Product specification §§3, 50](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/protocol/src/index.ts)
