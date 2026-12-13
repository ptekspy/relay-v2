# E7-T1 · Choose the ordinary client connection flow

[Plan](../../README.md) · [E7 · Ordinary TCP clients](../E7.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `docs/decisions`, `fixtures/tcp`

- [ ] Complete and verified

## Result to deliver

Resolve D1 with a worked client journey for a service that cannot interpret a browser invitation.

Generic clients may expose only byte counts, timing and connection status. Test with loopback binary and line-oriented fixtures. The initial join method must be understandable to a person who has no Relay-aware browser or SDK.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T1 · Define identities and versioned fixtures](../../E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) — Write a small language-neutral contract and JSON examples before the runtime and UI diverge.

This task owns [D1](../../Decisions.md). Record the alternatives, observed limits, chosen behaviour and review outcome there. Keep unapproved choices visibly provisional.

## Implementation steps

1. Compare a receiver-side loopback listener with a direct endpoint.
2. Specify how a user selects a service, learns the address and closes the bridge.
3. Define responsibility for port allocation, cancellation, timeout and error text.
4. Keep the normal client protocol unchanged and explain which diagnostics are available.

## Worked example

A developer wants to point an ordinary TCP client at a synthetic local line server. Describe both sides of the setup and exactly which address the client receives. Explain how two simultaneous destinations would be distinguished.

## Acceptance checks

- [ ] **Expected behaviour.** Walk from invitation to client command using a synthetic echo service. Publish the proposed interface, example output and a maintainer-reviewed decision.
- [ ] **Failure or boundary case.** Include an occupied port, unsupported binding and a client that joins after expiration. Each case has a defined result and clear ownership of cleanup.

## Evidence and handoff

Include the reviewed examples, the expected outcomes and any limits the next implementer must account for. Record how to reproduce any experiment and distinguish observations from proposals. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E7-T2 · Implement a bounded duplex TCP bridge](../E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md)

## Reference

[Product specification §§2, 16–17](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
