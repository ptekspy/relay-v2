# E20-T1 · Upload replay segments and commit cloud manifests

[Plan](../../README.md) · [E20 · Cloud history and retention](../E20.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/cloud-store`, `apps/edge/storage`

- [ ] Complete and verified

## Result to deliver

Support resumable transfer of a permitted recording while keeping local-only sessions local.

Cloud history extends the portable recording model. A local-only choice keeps evidence on the host. Use storage adapters with synthetic data for development and make quotas and retention durations configurable.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E17-T1 · Specify and write a portable ZIP](../../E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) — Export a consistent recording boundary as inspectable files with a versioned manifest.
- [E19-T3 · Enforce paid features consistently offline and online](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md) — Replace the development entitlement adapter with policy checks at the point of each paid operation.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Assign an owner and stable transfer ID.
2. Check storage choice and entitlement before transfer.
3. Upload content by checksummed segment, checkpoint acknowledgements and commit the manifest only after all required objects exist.
4. Expose progress and cancellation to the host.

## Worked example

Pause between the last object upload and manifest commit. Repeat the commit request and verify one recording appears. The library must never advertise a recording whose required segments are still missing.

## Acceptance checks

- [ ] **Expected behaviour.** Lose the connection midway and resume from a known checkpoint. Compare all remote checksums with the source and confirm a local-only run creates zero transfer requests.
- [ ] **Failure or boundary case.** Simulate a quota error, owner change and repeated commit. Preserve the local recording, discard or expire incomplete transfers and expose only one committed manifest.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E20-T2 · Open and search cloud history](../E20-Task-2-Open-and-search-cloud-history/E20-Task-2.md)

## Reference

[Product specification §§34, 37, 49](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/recording/src/storage.ts)
