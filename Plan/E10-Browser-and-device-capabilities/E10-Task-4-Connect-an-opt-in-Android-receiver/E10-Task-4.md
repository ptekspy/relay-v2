# E10-T4 · Connect an opt-in Android receiver

[Plan](../../README.md) · [E10 · Browser and device capabilities](../E10.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/android`, `tests/receivers`

- [ ] Complete and verified

## Result to deliver

Add a native receiver for supported Android devices with explicit capability reporting and permissions.

Access varies by client, browser and permission. Transport activity alone is useful. An explicitly enabled browser adapter may supply higher detail. Keep the capability list accurate across grant, navigation, revocation and disconnect.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E10-T3 · Deliver the supported browser adapter](../E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) — Implement the signals proven by the browser experiment using the negotiated capability contract.
- [E12-T1 · Define a targeted live command protocol](../../E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) — Specify the command lifecycle for reload, navigation and supported interaction actions.
- [E6-T3 · Deliver QR, code and CLI connection screens](../../E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) — Publish the approved destinations consistently to browser, mobile and command-line users.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Accept the same invitation as the browser.
2. Show the selected service and obtain permission before reporting a screen or enabling device interactions.
3. Restrict control to the displayed application surface.
4. Reuse frame IDs, target revisions and action outcomes.
5. Stop sending visual evidence when the receiver backgrounds, rotates into an unsupported state or loses its grant.
6. Supply a simulator fixture for contributors without hardware.

## Worked example

Use a portrait frame recorded before rotation and a landscape frame after it. Associate each with its actual viewport and capability revision. A controller referencing the portrait frame after rotation receives a stale-frame outcome.

## Acceptance checks

- [ ] **Expected behaviour.** Open the unchanged chat fixture by QR and compare an opted-in Android receiver with an ordinary mobile browser. Record the actual supported actions and verify a permitted tap acts on the selected receiver only.
- [ ] **Failure or boundary case.** Rotate, revoke capture or close the receiver while a tap is pending. Expire the stale action and remove capabilities. Label simulator-only results until a device run confirms behaviour.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§2, 17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/capabilities/src/index.ts)
