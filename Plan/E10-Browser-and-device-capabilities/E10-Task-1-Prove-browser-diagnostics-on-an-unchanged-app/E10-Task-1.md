# E10-T1 · Prove browser diagnostics on an unchanged app

[Plan](../../README.md) · [E10 · Browser and device capabilities](../E10.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `experiments/browser`, `docs/decisions`

- [ ] Complete and verified

## Result to deliver

Resolve D4 with an executable proof on one browser before promising screen, DOM or control support.

Access varies by client, browser and permission. Transport activity alone is useful. An explicitly enabled browser adapter may supply higher detail. Keep the capability list accurate across grant, navigation, revocation and disconnect.

## Before you start

Ready from the initial planning tree. This task has no prerequisites. Use its proposed area as the starting point and keep any prototype self-contained.

This task owns [D4](../../Decisions.md). Record the alternatives, observed limits, chosen behaviour and review outcome there. Keep unapproved choices visibly provisional.

## Implementation steps

1. Serve a small original page with a button, route change and deliberate error.
2. Compare a plain browser with a supported opt-in browser integration.
3. Capture a minimal signal from the page using documented browser facilities.
4. Record permissions, consent steps, cross-origin limits, teardown and measured overhead.
5. Keep the experiment runnable independently of the workspace bootstrap.

## Worked example

Record the browser version, integration mechanism and consent flow for each observed signal. Show the app source checksum before and after. An unavailable screen snapshot needs an honest fallback such as route and request timing.

## Acceptance checks

- [ ] **Expected behaviour.** Supply a reproducible run and capability matrix for both modes. Demonstrate a route change and at least one useful extra signal or document the observed blocker and viable fallback.
- [ ] **Failure or boundary case.** Revoke permission or switch to an unsupported browser. Capture stops, the application still works and the unsupported feature has a specific reason. Preserve the unchanged page as evidence.

## Evidence and handoff

Include the reviewed examples, the expected outcomes and any limits the next implementer must account for. Record how to reproduce any experiment and distinguish observations from proposals. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E10-T2 · Negotiate and revoke client capabilities](../E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md)

## Reference

[Product specification §§2, 17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/capabilities/src/index.ts)
