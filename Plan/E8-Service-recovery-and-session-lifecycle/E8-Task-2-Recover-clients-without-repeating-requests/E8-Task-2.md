# E8-T2 · Recover clients without repeating requests

[Plan](../../README.md) · [E8 · Service recovery and session lifecycle](../E8.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/gateway/reconnect`

- [ ] Complete and verified

## Result to deliver

Keep a session usable across an upstream restart or brief client disconnect.

Service availability, session state and consumer connectivity are independent. A retry may restore reachability but cannot guarantee an interrupted request or raw stream completed. Teardown must release only resources owned by the session.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E8-T1 · Track per-service availability and retry](../E8-Task-1-Track-per-service-availability-and-retry/E8-Task-1.md) — Start the session even when one or more selected targets are late and report recovery per endpoint.
- [E6-T2 · Issue and resolve session invitations](../../E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) — Implement the agreed selector contract and the lifetime of an ephemeral code.
- [E5-T3 · Support WebSockets and development hot reload](../../E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) — Keep bidirectional application traffic and framework live updates working alongside ordinary page requests.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Distinguish a returning consumer from a new consumer using the identity contract.
2. Restore the current snapshot and resume event delivery at a known cursor.
3. Report interrupted operations explicitly and leave application retries to the client.
4. Preserve the active share code and avoid changing other services’ state.

## Worked example

Have an API increment a test counter and disconnect just before returning the result. Reconnect the client and read the counter through a new request. The original action occurred once and the interruption is still visible.

## Acceptance checks

- [ ] **Expected behaviour.** Restart the API while the frontend and live-update service stay active. Rejoin a returning client and compare its current state with a continuously connected observer fixture.
- [ ] **Failure or boundary case.** Disconnect during a write and lose the acknowledgement. The target sees at most the original request and the client gets an honest unknown or interrupted outcome.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E7-T3 · Verify independent TCP consumers](../../E7-Ordinary-TCP-clients/E7-Task-3-Verify-independent-TCP-consumers/E7-Task-3.md)
- [E8-T3 · Implement pause, resume and graceful shutdown](../E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md)

## Reference

[Product specification §§21–24](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/test/e2e/user-journeys/journey-09-target-outage.test.ts)
