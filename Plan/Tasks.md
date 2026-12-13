# Task index

[Plan](README.md) · [Contributor guide](Working-on-a-task.md) · [Decision register](Decisions.md)

Open the task itself to check completion. Prerequisites are direct links. Each task also links forward to the tasks it unblocks. Tasks without prerequisites can start in the planning checkout.

## [E1 · Reproducible local build](E1-Reproducible-local-build/E1.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E1-T1 · Establish the workspace and verification commands](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) | None | Local preview |
| [E1-T2 · Restore the single-port reference journey](E1-Reproducible-local-build/E1-Task-2-Restore-the-single-port-reference-journey/E1-Task-2.md) | [E1-T1](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) | Local preview |
| [E1-T3 · Build and rehearse an offline installation kit](E1-Reproducible-local-build/E1-Task-3-Build-and-rehearse-an-offline-installation-kit/E1-Task-3.md) | [E1-T2](E1-Reproducible-local-build/E1-Task-2-Restore-the-single-port-reference-journey/E1-Task-2.md) | Local preview |

## [E2 · Sessions, services and connections](E2-Sessions-services-and-connections/E2.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E2-T1 · Define identities and versioned fixtures](E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) | None | Local preview |
| [E2-T2 · Implement validated contracts and event ordering](E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) | [E1-T1](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) · [E2-T1](E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) | Local preview |
| [E2-T3 · Publish snapshots and resumable changes](E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) | [E2-T2](E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) | Local preview |

## [E3 · Project configuration and dependencies](E3-Project-configuration-and-dependencies/E3.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E3-T1 · Parse ports, names and saved projects](E3-Project-configuration-and-dependencies/E3-Task-1-Parse-ports-names-and-saved-projects/E3-Task-1.md) | [E1-T1](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) · [E2-T2](E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) | Local preview |
| [E3-T2 · Resolve the service graph](E3-Project-configuration-and-dependencies/E3-Task-2-Resolve-the-service-graph/E3-Task-2.md) | [E3-T1](E3-Project-configuration-and-dependencies/E3-Task-1-Parse-ports-names-and-saved-projects/E3-Task-1.md) | Local preview |
| [E3-T3 · Resolve and explain session policy](E3-Project-configuration-and-dependencies/E3-Task-3-Resolve-and-explain-session-policy/E3-Task-3.md) | [E3-T2](E3-Project-configuration-and-dependencies/E3-Task-2-Resolve-the-service-graph/E3-Task-2.md) | Local preview |

## [E4 · Browser and terminal setup](E4-Browser-and-terminal-setup/E4.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E4-T1 · Model the setup and approval flow](E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) | [E3-T3](E3-Project-configuration-and-dependencies/E3-Task-3-Resolve-and-explain-session-policy/E3-Task-3.md) · [E2-T3](E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) | Local preview |
| [E4-T2 · Implement the interactive terminal wizard](E4-Browser-and-terminal-setup/E4-Task-2-Implement-the-interactive-terminal-wizard/E4-Task-2.md) | [E4-T1](E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) | Local preview |
| [E4-T3 · Implement the browser wizard and offline shell](E4-Browser-and-terminal-setup/E4-Task-3-Implement-the-browser-wizard-and-offline-shell/E4-Task-3.md) | [E4-T1](E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) | Local preview |
| [E4-T4 · Preserve the homepage intro](E4-Browser-and-terminal-setup/E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md) | [E1-T1](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) | Local preview |

## [E5 · Multi-service gateway](E5-Multi-service-gateway/E5.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E5-T1 · Build a routing table for approved endpoints](E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) | [E1-T2](E1-Reproducible-local-build/E1-Task-2-Restore-the-single-port-reference-journey/E1-Task-2.md) · [E2-T3](E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) · [E3-T2](E3-Project-configuration-and-dependencies/E3-Task-2-Resolve-the-service-graph/E3-Task-2.md) | Local preview |
| [E5-T2 · Forward HTTP and event streams faithfully](E5-Multi-service-gateway/E5-Task-2-Forward-HTTP-and-event-streams-faithfully/E5-Task-2.md) | [E5-T1](E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) | Local preview |
| [E5-T3 · Support WebSockets and development hot reload](E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) | [E5-T1](E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) · [E5-T2](E5-Multi-service-gateway/E5-Task-2-Forward-HTTP-and-event-streams-faithfully/E5-Task-2.md) | Local preview |

## [E6 · Joining and choosing a destination](E6-Joining-and-choosing-a-destination/E6.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E6-T1 · Decide code scope and landing rules](E6-Joining-and-choosing-a-destination/E6-Task-1-Decide-code-scope-and-landing-rules/E6-Task-1.md) | [E2-T1](E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) | Local preview |
| [E6-T2 · Issue and resolve session invitations](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) | [E6-T1](E6-Joining-and-choosing-a-destination/E6-Task-1-Decide-code-scope-and-landing-rules/E6-Task-1.md) · [E5-T1](E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) | Local preview |
| [E6-T3 · Deliver QR, code and CLI connection screens](E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) | [E6-T2](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) · [E4-T2](E4-Browser-and-terminal-setup/E4-Task-2-Implement-the-interactive-terminal-wizard/E4-Task-2.md) · [E4-T3](E4-Browser-and-terminal-setup/E4-Task-3-Implement-the-browser-wizard-and-offline-shell/E4-Task-3.md) | Local preview |

## [E7 · Ordinary TCP clients](E7-Ordinary-TCP-clients/E7.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E7-T1 · Choose the ordinary client connection flow](E7-Ordinary-TCP-clients/E7-Task-1-Choose-the-ordinary-client-connection-flow/E7-Task-1.md) | [E2-T1](E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) | Local preview |
| [E7-T2 · Implement a bounded duplex TCP bridge](E7-Ordinary-TCP-clients/E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md) | [E7-T1](E7-Ordinary-TCP-clients/E7-Task-1-Choose-the-ordinary-client-connection-flow/E7-Task-1.md) · [E6-T2](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) | Local preview |
| [E7-T3 · Verify independent TCP consumers](E7-Ordinary-TCP-clients/E7-Task-3-Verify-independent-TCP-consumers/E7-Task-3.md) | [E7-T2](E7-Ordinary-TCP-clients/E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md) · [E8-T2](E8-Service-recovery-and-session-lifecycle/E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md) · [E9-T2](E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) | Local preview |

## [E8 · Service recovery and session lifecycle](E8-Service-recovery-and-session-lifecycle/E8.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E8-T1 · Track per-service availability and retry](E8-Service-recovery-and-session-lifecycle/E8-Task-1-Track-per-service-availability-and-retry/E8-Task-1.md) | [E5-T1](E5-Multi-service-gateway/E5-Task-1-Build-a-routing-table-for-approved-endpoints/E5-Task-1.md) | Local preview |
| [E8-T2 · Recover clients without repeating requests](E8-Service-recovery-and-session-lifecycle/E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md) | [E8-T1](E8-Service-recovery-and-session-lifecycle/E8-Task-1-Track-per-service-availability-and-retry/E8-Task-1.md) · [E6-T2](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) · [E5-T3](E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) | Local preview |
| [E8-T3 · Implement pause, resume and graceful shutdown](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) | [E8-T2](E8-Service-recovery-and-session-lifecycle/E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md) · [E6-T3](E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) | Local preview |

## [E9 · Live host dashboard](E9-Live-host-dashboard/E9.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E9-T1 · Project live session data into dashboard rows](E9-Live-host-dashboard/E9-Task-1-Project-live-session-data-into-dashboard-rows/E9-Task-1.md) | [E2-T3](E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) | Local preview |
| [E9-T2 · Connect the dashboard to the running gateway](E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) | [E9-T1](E9-Live-host-dashboard/E9-Task-1-Project-live-session-data-into-dashboard-rows/E9-Task-1.md) · [E5-T2](E5-Multi-service-gateway/E5-Task-2-Forward-HTTP-and-event-streams-faithfully/E5-Task-2.md) · [E6-T2](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) · [E8-T1](E8-Service-recovery-and-session-lifecycle/E8-Task-1-Track-per-service-availability-and-retry/E8-Task-1.md) | Local preview |
| [E9-T3 · Verify dashboard parity during lifecycle changes](E9-Live-host-dashboard/E9-Task-3-Verify-dashboard-parity-during-lifecycle-changes/E9-Task-3.md) | [E9-T2](E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) · [E8-T3](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) · [E4-T2](E4-Browser-and-terminal-setup/E4-Task-2-Implement-the-interactive-terminal-wizard/E4-Task-2.md) | Local preview |

## [E10 · Browser and device capabilities](E10-Browser-and-device-capabilities/E10.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E10-T1 · Prove browser diagnostics on an unchanged app](E10-Browser-and-device-capabilities/E10-Task-1-Prove-browser-diagnostics-on-an-unchanged-app/E10-Task-1.md) | None | Local preview |
| [E10-T2 · Negotiate and revoke client capabilities](E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) | [E10-T1](E10-Browser-and-device-capabilities/E10-Task-1-Prove-browser-diagnostics-on-an-unchanged-app/E10-Task-1.md) · [E2-T3](E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) | Local preview |
| [E10-T3 · Deliver the supported browser adapter](E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) | [E10-T2](E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) · [E5-T3](E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) | Local preview |
| [E10-T4 · Connect an opt-in Android receiver](E10-Browser-and-device-capabilities/E10-Task-4-Connect-an-opt-in-Android-receiver/E10-Task-4.md) | [E10-T3](E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) · [E12-T1](E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) · [E6-T3](E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) | Full launch |

## [E11 · Connection inspector](E11-Connection-inspector/E11.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E11-T1 · Collect request and response diagnostics](E11-Connection-inspector/E11-Task-1-Collect-request-and-response-diagnostics/E11-Task-1.md) | [E5-T3](E5-Multi-service-gateway/E5-Task-3-Support-WebSockets-and-development-hot-reload/E5-Task-3.md) · [E2-T3](E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) | Local preview |
| [E11-T2 · Build the live connection detail view](E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) | [E11-T1](E11-Connection-inspector/E11-Task-1-Collect-request-and-response-diagnostics/E11-Task-1.md) · [E9-T2](E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) · [E10-T3](E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) | Local preview |
| [E11-T3 · Trace a failure across services](E11-Connection-inspector/E11-Task-3-Trace-a-failure-across-services/E11-Task-3.md) | [E11-T2](E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) · [E25-T2](E25-Compatibility-performance-and-release-checks/E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md) | Local preview |

## [E12 · Independent controls and device comparison](E12-Independent-controls-and-device-comparison/E12.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E12-T1 · Define a targeted live command protocol](E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) | [E10-T2](E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) · [E8-T3](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) | Local preview |
| [E12-T2 · Wire supported controls into the inspector](E12-Independent-controls-and-device-comparison/E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md) | [E12-T1](E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) · [E11-T2](E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) | Local preview |
| [E12-T3 · Compare independent client outcomes](E12-Independent-controls-and-device-comparison/E12-Task-3-Compare-independent-client-outcomes/E12-Task-3.md) | [E11-T3](E11-Connection-inspector/E11-Task-3-Trace-a-failure-across-services/E11-Task-3.md) · [E12-T2](E12-Independent-controls-and-device-comparison/E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md) | Local preview |

## [E13 · Synchronized recording](E13-Synchronized-recording/E13.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E13-T1 · Define the recording format and capture policy](E13-Synchronized-recording/E13-Task-1-Define-the-recording-format-and-capture-policy/E13-Task-1.md) | [E2-T2](E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) · [E10-T2](E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) | Local preview |
| [E13-T2 · Align concurrent sources and identify gaps](E13-Synchronized-recording/E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md) | [E13-T1](E13-Synchronized-recording/E13-Task-1-Define-the-recording-format-and-capture-policy/E13-Task-1.md) · [E11-T1](E11-Connection-inspector/E11-Task-1-Collect-request-and-response-diagnostics/E11-Task-1.md) | Local preview |
| [E13-T3 · Write and recover bounded recordings](E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) | [E13-T2](E13-Synchronized-recording/E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md) · [E10-T3](E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) · [E8-T3](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) | Local preview |

## [E14 · Live rewind and playback](E14-Live-rewind-and-playback/E14.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E14-T1 · Reconstruct state at an arbitrary cursor](E14-Live-rewind-and-playback/E14-Task-1-Reconstruct-state-at-an-arbitrary-cursor/E14-Task-1.md) | [E13-T3](E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) | Local preview |
| [E14-T2 · Build live and historical timeline navigation](E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) | [E14-T1](E14-Live-rewind-and-playback/E14-Task-1-Reconstruct-state-at-an-arbitrary-cursor/E14-Task-1.md) · [E11-T2](E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) | Local preview |
| [E14-T3 · Verify synchronized comparison and live isolation](E14-Live-rewind-and-playback/E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md) | [E14-T2](E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) · [E12-T3](E12-Independent-controls-and-device-comparison/E12-Task-3-Compare-independent-client-outcomes/E12-Task-3.md) | Local preview |

## [E15 · Markers, notes and tester comments](E15-Markers-notes-and-tester-comments/E15.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E15-T1 · Generate and filter automatic markers](E15-Markers-notes-and-tester-comments/E15-Task-1-Generate-and-filter-automatic-markers/E15-Task-1.md) | [E13-T2](E13-Synchronized-recording/E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md) | Local preview |
| [E15-T2 · Add manual markers and host notes](E15-Markers-notes-and-tester-comments/E15-Task-2-Add-manual-markers-and-host-notes/E15-Task-2.md) | [E15-T1](E15-Markers-notes-and-tester-comments/E15-Task-1-Generate-and-filter-automatic-markers/E15-Task-1.md) · [E14-T2](E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) | Local preview |
| [E15-T3 · Anchor tester threads to captured evidence](E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) | [E15-T2](E15-Markers-notes-and-tester-comments/E15-Task-2-Add-manual-markers-and-host-notes/E15-Task-2.md) · [E10-T3](E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) | Local preview |

## [E16 · Local history and search](E16-Local-history-and-search/E16.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E16-T1 · Catalogue local sessions and retention](E16-Local-history-and-search/E16-Task-1-Catalogue-local-sessions-and-retention/E16-Task-1.md) | [E13-T3](E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) | Local preview |
| [E16-T2 · Index and query retained evidence](E16-Local-history-and-search/E16-Task-2-Index-and-query-retained-evidence/E16-Task-2.md) | [E16-T1](E16-Local-history-and-search/E16-Task-1-Catalogue-local-sessions-and-retention/E16-Task-1.md) · [E15-T3](E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) | Local preview |
| [E16-T3 · Navigate from search results to Replay](E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) | [E16-T2](E16-Local-history-and-search/E16-Task-2-Index-and-query-retained-evidence/E16-Task-2.md) · [E14-T2](E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) | Local preview |

## [E17 · Portable Replay export and import](E17-Portable-Replay-export-and-import/E17.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E17-T1 · Specify and write a portable ZIP](E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) | [E13-T3](E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) · [E15-T3](E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) | Local preview |
| [E17-T2 · Validate and open read-only imports](E17-Portable-Replay-export-and-import/E17-Task-2-Validate-and-open-read-only-imports/E17-Task-2.md) | [E17-T1](E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) · [E14-T1](E14-Live-rewind-and-playback/E14-Task-1-Reconstruct-state-at-an-arbitrary-cursor/E14-Task-1.md) | Local preview |
| [E17-T3 · Rehearse cross-machine failure handoff](E17-Portable-Replay-export-and-import/E17-Task-3-Rehearse-cross-machine-failure-handoff/E17-Task-3.md) | [E17-T2](E17-Portable-Replay-export-and-import/E17-Task-2-Validate-and-open-read-only-imports/E17-Task-2.md) · [E14-T3](E14-Live-rewind-and-playback/E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md) · [E16-T3](E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) | Local preview |

## [E18 · Remote sessions and reconnection](E18-Remote-sessions-and-reconnection/E18.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E18-T1 · Define the remote link and edge contract](E18-Remote-sessions-and-reconnection/E18-Task-1-Define-the-remote-link-and-edge-contract/E18-Task-1.md) | [E8-T3](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) · [E7-T2](E7-Ordinary-TCP-clients/E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md) · [E19-T1](E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) | Full launch |
| [E18-T2 · Deliver remote routing and hosted setup](E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md) | [E18-T1](E18-Remote-sessions-and-reconnection/E18-Task-1-Define-the-remote-link-and-edge-contract/E18-Task-1.md) · [E19-T2](E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) · [E6-T3](E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) | Full launch |
| [E18-T3 · Resume remote sessions after an outage](E18-Remote-sessions-and-reconnection/E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md) | [E18-T2](E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md) · [E13-T3](E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) | Full launch |

## [E19 · Accounts, subscriptions and offline access](E19-Accounts-subscriptions-and-offline-access/E19.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E19-T1 · Define the entitlement matrix and offline rule](E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) | [E2-T1](E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) | Full launch |
| [E19-T2 · Integrate accounts and subscription changes](E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) | [E19-T1](E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) · [E4-T1](E4-Browser-and-terminal-setup/E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) | Full launch |
| [E19-T3 · Enforce paid features consistently offline and online](E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md) | [E19-T2](E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) · [E13-T3](E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) · [E15-T3](E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) · [E16-T3](E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) | Full launch |

## [E20 · Cloud history and retention](E20-Cloud-history-and-retention/E20.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E20-T1 · Upload replay segments and commit cloud manifests](E20-Cloud-history-and-retention/E20-Task-1-Upload-replay-segments-and-commit-cloud-manifests/E20-Task-1.md) | [E17-T1](E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) · [E19-T3](E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md) | Full launch |
| [E20-T2 · Open and search cloud history](E20-Cloud-history-and-retention/E20-Task-2-Open-and-search-cloud-history/E20-Task-2.md) | [E20-T1](E20-Cloud-history-and-retention/E20-Task-1-Upload-replay-segments-and-commit-cloud-manifests/E20-Task-1.md) · [E16-T3](E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) | Full launch |
| [E20-T3 · Apply quotas, retention and deletion](E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) | [E20-T2](E20-Cloud-history-and-retention/E20-Task-2-Open-and-search-cloud-history/E20-Task-2.md) | Full launch |

## [E21 · Reusable aliases](E21-Reusable-aliases/E21.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E21-T1 · Define alias reservation and resolution](E21-Reusable-aliases/E21-Task-1-Define-alias-reservation-and-resolution/E21-Task-1.md) | [E6-T2](E6-Joining-and-choosing-a-destination/E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) · [E19-T2](E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) | Full launch |
| [E21-T2 · Make binding and takeover atomic](E21-Reusable-aliases/E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md) | [E21-T1](E21-Reusable-aliases/E21-Task-1-Define-alias-reservation-and-resolution/E21-Task-1.md) · [E8-T3](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) · [E24-T1](E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) | Full launch |
| [E21-T3 · Add alias management to setup and sharing](E21-Reusable-aliases/E21-Task-3-Add-alias-management-to-setup-and-sharing/E21-Task-3.md) | [E21-T2](E21-Reusable-aliases/E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md) · [E18-T2](E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md) | Full launch |

## [E22 · Team workspaces and observers](E22-Team-workspaces-and-observers/E22.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E22-T1 · Define organisations, roles and host allowances](E22-Team-workspaces-and-observers/E22-Task-1-Define-organisations-roles-and-host-allowances/E22-Task-1.md) | [E19-T2](E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) | Full launch |
| [E22-T2 · Implement team-only joining and live observation](E22-Team-workspaces-and-observers/E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md) | [E22-T1](E22-Team-workspaces-and-observers/E22-Task-1-Define-organisations-roles-and-host-allowances/E22-Task-1.md) · [E18-T2](E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md) · [E9-T2](E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) | Full launch |
| [E22-T3 · Share recordings, search and discussion within a team](E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md) | [E22-T2](E22-Team-workspaces-and-observers/E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md) · [E20-T3](E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) · [E15-T3](E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) | Full launch |

## [E23 · Control handoff](E23-Control-handoff/E23.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E23-T1 · Implement per-connection ownership transitions](E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md) | [E12-T1](E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) · [E22-T2](E22-Team-workspaces-and-observers/E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md) · [E24-T1](E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) | Full launch |
| [E23-T2 · Expose control requests and handoff in the UI](E23-Control-handoff/E23-Task-2-Expose-control-requests-and-handoff-in-the-UI/E23-Task-2.md) | [E23-T1](E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md) · [E12-T2](E12-Independent-controls-and-device-comparison/E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md) | Full launch |
| [E23-T3 · Verify races and controller recovery](E23-Control-handoff/E23-Task-3-Verify-races-and-controller-recovery/E23-Task-3.md) | [E23-T2](E23-Control-handoff/E23-Task-2-Expose-control-requests-and-handoff-in-the-UI/E23-Task-2.md) · [E18-T3](E18-Remote-sessions-and-reconnection/E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md) | Full launch |

## [E24 · Audit history](E24-Audit-history/E24.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E24-T1 · Define the audit event and append interface](E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) | [E2-T2](E2-Sessions-services-and-connections/E2-Task-2-Implement-validated-contracts-and-event-ordering/E2-Task-2.md) · [E19-T1](E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) | Full launch |
| [E24-T2 · Persist audit events with product actions](E24-Audit-history/E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md) | [E24-T1](E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) · [E21-T2](E21-Reusable-aliases/E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md) · [E22-T3](E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md) · [E23-T1](E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md) · [E17-T1](E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) | Full launch |
| [E24-T3 · Build the audit viewer and retention lifecycle](E24-Audit-history/E24-Task-3-Build-the-audit-viewer-and-retention-lifecycle/E24-Task-3.md) | [E24-T2](E24-Audit-history/E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md) · [E20-T3](E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) | Full launch |

## [E25 · Compatibility, performance and release checks](E25-Compatibility-performance-and-release-checks/E25.md)

| Task | Prerequisites | Release |
| --- | --- | --- |
| [E25-T1 · Design the reference journeys and support matrix](E25-Compatibility-performance-and-release-checks/E25-Task-1-Design-the-reference-journeys-and-support-matrix/E25-Task-1.md) | None | Local preview |
| [E25-T2 · Implement the deterministic chat fixture](E25-Compatibility-performance-and-release-checks/E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md) | [E25-T1](E25-Compatibility-performance-and-release-checks/E25-Task-1-Design-the-reference-journeys-and-support-matrix/E25-Task-1.md) · [E1-T1](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) | Local preview |
| [E25-T3 · Measure compatibility and long-session limits](E25-Compatibility-performance-and-release-checks/E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md) | [E25-T2](E25-Compatibility-performance-and-release-checks/E25-Task-2-Implement-the-deterministic-chat-fixture/E25-Task-2.md) · [E8-T3](E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) · [E14-T3](E14-Live-rewind-and-playback/E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md) · [E7-T3](E7-Ordinary-TCP-clients/E7-Task-3-Verify-independent-TCP-consumers/E7-Task-3.md) | Local preview |
| [E25-T4 · Qualify the offline local preview](E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md) | [E1-T3](E1-Reproducible-local-build/E1-Task-3-Build-and-rehearse-an-offline-installation-kit/E1-Task-3.md) · [E4-T4](E4-Browser-and-terminal-setup/E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md) · [E9-T3](E9-Live-host-dashboard/E9-Task-3-Verify-dashboard-parity-during-lifecycle-changes/E9-Task-3.md) · [E17-T3](E17-Portable-Replay-export-and-import/E17-Task-3-Rehearse-cross-machine-failure-handoff/E17-Task-3.md) · [E25-T3](E25-Compatibility-performance-and-release-checks/E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md) | Local preview |
| [E25-T5 · Qualify Remote and Teams for launch](E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md) | [E25-T4](E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md) · [E18-T3](E18-Remote-sessions-and-reconnection/E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md) · [E19-T3](E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md) · [E20-T3](E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) · [E21-T3](E21-Reusable-aliases/E21-Task-3-Add-alias-management-to-setup-and-sharing/E21-Task-3.md) · [E22-T3](E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md) · [E23-T3](E23-Control-handoff/E23-Task-3-Verify-races-and-controller-recovery/E23-Task-3.md) · [E24-T3](E24-Audit-history/E24-Task-3-Build-the-audit-viewer-and-retention-lifecycle/E24-Task-3.md) · [E10-T4](E10-Browser-and-device-capabilities/E10-Task-4-Connect-an-opt-in-Android-receiver/E10-Task-4.md) | Full launch |
