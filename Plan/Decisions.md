# Product decision register

[Plan](README.md) · [All tasks](Tasks.md)

The [original use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md#decisions-exposed-by-these-use-cases) leaves these choices open. The owner task produces examples and a recommendation. Record the agreed behaviour, rationale, review link and date in the entry below when resolved. Link any affected contract revision and update its fixtures together.

## D1 · Ordinary TCP joining

**Open** · How does an unmodified TCP client join a selected endpoint?

Compare a receiver-side loopback address with a direct endpoint. Write the setup and closure sequence for both.

Owner · [E7-T1 · Choose the ordinary client connection flow](E7-Ordinary-TCP-clients/E7-Task-1-Choose-the-ordinary-client-connection-flow/E7-Task-1.md)

Implementation · [E7-T2 · Implement a bounded duplex TCP bridge](E7-Ordinary-TCP-clients/E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md)

## D2 · Destination or access scope

**Open** · Does a service suffix restrict access or just choose the first destination?

Document the exact reachable services for the whole code and each suffix. Show that scope before a host shares it.

Owner · [E6-T1 · Decide code scope and landing rules](E6-Joining-and-choosing-a-destination/E6-Task-1-Decide-code-scope-and-landing-rules/E6-Task-1.md)

Implementation · [E6-T2 · Issue and resolve session invitations](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md)

## D3 · Whole-session landing page

**Open** · Where does a whole-session visual client land when several services are available?

Compare an explicit chooser with a configured default. Define behaviour for an unavailable default and a nonvisual service.

Owner · [E6-T1 · Decide code scope and landing rules](E6-Joining-and-choosing-a-destination/E6-Task-1-Decide-code-scope-and-landing-rules/E6-Task-1.md)

Implementation · [E6-T3 · Deliver QR, code and CLI connection screens](E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md)

## D4 · Browser observation and control

**Open** · Which observations and controls can Relay obtain without changing the target app?

Build a supported-browser proof and record consent, cross-origin, revocation and ordinary-client limitations signal by signal.

Owner · [E10-T1 · Prove browser diagnostics on an unchanged app](E10-Browser-and-device-capabilities/E10-Task-1-Prove-browser-diagnostics-on-an-unchanged-app/E10-Task-1.md)

Implementation · [E10-T2 · Negotiate and revoke client capabilities](E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md)

## D5 · Paid local operation offline

**Open** · How long may paid local capabilities operate offline?

Specify the last verified decision, expiry boundary, denial behaviour and treatment of already owned recordings. Free local sharing stays available.

Owner · [E19-T1 · Define the entitlement matrix and offline rule](E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md)

Implementation · [E19-T3 · Enforce paid features consistently offline and online](E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md)

## Commercial parameters

Prices, alias counts, storage quotas, retention periods and host allowances remain product inputs. Keep them configurable. [E19 · Accounts, subscriptions and offline access](E19-Accounts-subscriptions-and-offline-access/E19.md) owns the feature matrix, [E20 · Cloud history and retention](E20-Cloud-history-and-retention/E20.md) owns storage, [E21 · Reusable aliases](E21-Reusable-aliases/E21.md) owns aliases and [E22 · Team workspaces and observers](E22-Team-workspaces-and-observers/E22.md) owns team allowances. Fixture numbers illustrate behaviour only.
