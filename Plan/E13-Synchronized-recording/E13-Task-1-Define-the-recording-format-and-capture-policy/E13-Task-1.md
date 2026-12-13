# E13-T1 · Define the recording format and capture policy

[Plan](../../README.md) · [E13 · Synchronized recording](../E13.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/recording/schema`, `fixtures/replay`

- [ ] Complete and verified

## Result to deliver

Specify a versioned manifest, appendable events, checkpoints and media references for a portable recording.

Use the session sequence for deterministic playback and preserve each source clock for interpretation. Concurrent events may have uncertain real-world order. Redaction happens before durable writes and recording is explicitly enabled. Capture gaps, revocation and resource limits belong in the history.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E2-T2 · Implement validated contracts and event ordering](../../E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) — Turn the reviewed fixtures into shared types and runtime validation for session snapshots and events.
- [E10-T2 · Negotiate and revoke client capabilities](../../E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) — Give each live connection a versioned capability set that the host can query and subscribe to.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Design stable references to session, service, connection, event and separately stored assets.
2. Define which fields are eligible for capture and when a field or entire visual frame must be omitted.
3. Model disabled, redacted, unavailable and truncated evidence.
4. Provide an entitlement adapter with synthetic decisions for development and an explicit off state.

## Worked example

Include a schema sample for a session that has two clients, one media asset and a period of declined visual recording. Identify the last durable sequence and declared optional fields so readers can determine what evidence exists.

## Acceptance checks

- [ ] **Expected behaviour.** Serialize an example containing a frame, request, capability change and missing interval. A reader can identify the captured sources and explain every omission.
- [ ] **Failure or boundary case.** Supply an unsupported version, a missing asset and a disabled capture grant. Validate the first two and confirm disabled capture produces no stored payload.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E13-T2 · Align concurrent sources and identify gaps](../E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md)

## Reference

[Product specification §§25–29, 34](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/recording/src/types.ts)
