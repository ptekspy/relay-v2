# E7-T2 · Implement a bounded duplex TCP bridge

[Plan](../../README.md) · [E7 · Ordinary TCP clients](../E7.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/gateway/tcp`, `apps/cli/receiver`

- [ ] Complete and verified

## Result to deliver

Implement the approved client flow using ordinary sockets on each side.

Generic clients may expose only byte counts, timing and connection status. Test with loopback binary and line-oriented fixtures. The initial join method must be understandable to a person who has no Relay-aware browser or SDK.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E7-T1 · Choose the ordinary client connection flow](../E7-Task-1-Choose-the-ordinary-client-connection-flow/E7-Task-1.md) — Resolve D1 with a worked client journey for a service that cannot interpret a browser invitation.
- [E6-T2 · Issue and resolve session invitations](../../E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) — Implement the agreed selector contract and the lifetime of an ephemeral code.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Map the selected destination once, relay binary data in both directions and propagate half-close, resets and cancellation.
2. Bound pending writes and make teardown idempotent.
3. Emit connection start, bytes transferred, duration and close reason.
4. Keep raw application payloads outside the transport summary.

## Worked example

Use alternating zero bytes and multibyte values split into uneven chunks. Have the server wait for the client’s write-side closure before returning its checksum. This exposes premature socket destruction and text conversion.

## Acceptance checks

- [ ] **Expected behaviour.** Transfer a seeded binary stream through an ordinary client and compare checksums at both ends. Half-close the request and verify the server can still send its final reply.
- [ ] **Failure or boundary case.** Slow one reader, terminate the other peer and attempt a new connection. Measure bounded memory, cleared listeners and an accurate termination reason.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E7-T3 · Verify independent TCP consumers](../E7-Task-3-Verify-independent-TCP-consumers/E7-Task-3.md)
- [E18-T1 · Define the remote link and edge contract](../../E18-Remote-sessions-and-reconnection/E18-Task-1-Define-the-remote-link-and-edge-contract/E18-Task-1.md)

## Reference

[Product specification §§2, 16–17](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
