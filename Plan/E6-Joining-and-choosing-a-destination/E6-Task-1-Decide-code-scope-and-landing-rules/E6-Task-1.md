# E6-T1 · Decide code scope and landing rules

[Plan](../../README.md) · [E6 · Joining and choosing a destination](../E6.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `docs/decisions`, `fixtures/join`

- [ ] Complete and verified

## Result to deliver

Resolve D2 and D3 before the gateway and user interface interpret the same code differently.

A session code lives until intentional shutdown. A selector can determine where the client lands, while the access policy controls what the client may use. The meaning of a service suffix and the whole-session landing screen require explicit product decisions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T1 · Define identities and versioned fixtures](../../E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) — Write a small language-neutral contract and JSON examples before the runtime and UI diverge.

This task owns [D2 and D3](../../Decisions.md). Record the alternatives, observed limits, chosen behaviour and review outcome there. Keep unapproved choices visibly provisional.

## Implementation steps

1. Write a decision table comparing destination hints with restricted grants.
2. Recommend one public behaviour, document how team-only access composes with it and record the maintainer decision.
3. Define landing rules for one service, many services, a default port and two hosts sharing a port number.
4. Supply examples of the exact wording a host and consumer would see.

## Worked example

Show a host sharing an API suffix to a teammate. Answer whether that teammate can also reach the frontend, how the answer appears before approval and whether typing a different selector changes it. Make the same answer visible across QR and text flows.

## Acceptance checks

- [ ] **Expected behaviour.** Walk through `ABC123`, `ABC123-api` and `ABC123-4000` with a two-service fixture. Each example specifies the initial destination and the full set of reachable targets.
- [ ] **Failure or boundary case.** Include an ambiguous suffix, an expired code and a missing default. If a choice is unresolved, keep affected launch behaviour explicitly unavailable and document the decision needed.

## Evidence and handoff

Include the reviewed examples, the expected outcomes and any limits the next implementer must account for. Record how to reproduce any experiment and distinguish observations from proposals. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E6-T2 · Issue and resolve session invitations](../E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md)

## Reference

[Product specification §§6, 14–16, 41](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/session.ts)
