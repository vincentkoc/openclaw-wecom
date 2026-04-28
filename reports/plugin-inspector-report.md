# OpenClaw Plugin Compatibility Report

Generated: deterministic
Status: PASS

## Summary

| Metric                    | Value |
| ------------------------- | ----- |
| Fixtures                  | 1     |
| High-priority fixtures    | 1     |
| Hard breakages            | 0     |
| Warnings                  | 1     |
| Compatibility suggestions | 5     |
| Issue findings            | 6     |
| P0 issues                 | 0     |
| P1 issues                 | 1     |
| Live issues               | 0     |
| Live P0 issues            | 0     |
| Compat gaps               | 0     |
| Deprecation warnings      | 1     |
| Inspector gaps            | 5     |
| Upstream metadata         | 0     |
| Contract probes           | 6     |
| Decision rows             | 6     |

## Triage Overview

| Class               | Count | P0 | Meaning                                                                                                         |
| ------------------- | ----- | -- | --------------------------------------------------------------------------------------------------------------- |
| live-issue          | 0     | 0  | Potential runtime breakage in the target OpenClaw/plugin pair. P0 only when it is not a deprecated compat seam. |
| compat-gap          | 0     | -  | Compatibility behavior is needed but missing from the target OpenClaw compat registry.                          |
| deprecation-warning | 1     | -  | Plugin uses a supported but deprecated compatibility seam; keep it wired while migration exists.                |
| inspector-gap       | 5     | -  | Plugin Inspector needs stronger capture/probe evidence before making contract judgments.                        |
| upstream-metadata   | 0     | -  | Plugin package or manifest metadata should improve upstream; not a target OpenClaw live break by itself.        |
| fixture-regression  | 0     | -  | Fixture no longer exposes an expected seam; investigate fixture pin or scanner drift.                           |

## P0 Live Issues

_none_

## Live Issues

_none_

## Compat Gaps

_none_

## Deprecation Warnings

- P2 **wecom** `deprecation-warning` `core-compat-adapter`
  - **legacy-root-sdk-import**: wecom: root plugin SDK barrel is still used by fixtures
  - state: open · compat:deprecated · deprecated
  - evidence:
    - openclaw/plugin-sdk @ index.ts:1
    - openclaw/plugin-sdk @ src/accounts.ts:1
    - openclaw/plugin-sdk @ src/agent/handler.ts:9
    - openclaw/plugin-sdk @ src/channel.ts:5
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:17
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:18
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:19
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:20
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:21
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:22
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:23
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:27
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:30
    - openclaw/plugin-sdk @ src/config/accounts.ts:5
    - openclaw/plugin-sdk @ src/config/media.ts:1
    - openclaw/plugin-sdk @ src/config/network.ts:1
    - openclaw/plugin-sdk @ src/config/routing.ts:1
    - openclaw/plugin-sdk @ src/dynamic-agent.ts:8
    - openclaw/plugin-sdk @ src/gateway-monitor.ts:5
    - openclaw/plugin-sdk @ src/monitor.ts:6
    - openclaw/plugin-sdk @ src/monitor/types.ts:2
    - openclaw/plugin-sdk @ src/onboarding.ts:9
    - openclaw/plugin-sdk @ src/outbound.ts:1
    - openclaw/plugin-sdk @ src/runtime.ts:1
    - openclaw/plugin-sdk @ src/shared/command-auth.ts:1
    - openclaw/plugin-sdk @ src/ws-adapter.ts:14

## Inspector Proof Gaps

- P1 **wecom** `inspector-gap` `inspector-follow-up`
  - **registration-capture-gap**: wecom: runtime registrations need capture before contract judgment
  - state: open · compat:none
  - evidence:
    - registerChannel @ index.ts:31
    - registerHttpRoute @ index.ts:34

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **channel-contract-probe**: wecom: channel runtime needs envelope/config probes
  - state: open · compat:none
  - evidence:
    - registerChannel @ index.ts:31

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **package-dependency-install-required**: wecom: cold import requires isolated dependency installation
  - state: open · compat:none
  - evidence:
    - @wecom/aibot-node-sdk @ package.json
    - fast-xml-parser @ package.json
    - file-type @ package.json
    - undici @ package.json
    - zod @ package.json
    - openclaw @ package.json

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **package-typescript-source-entrypoint**: wecom: cold import needs TypeScript source entrypoint support
  - state: open · compat:none
  - evidence:
    - extension:index.ts

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **runtime-tool-capture**: wecom: runtime tool schema needs registration capture
  - state: open · compat:none
  - evidence:
    - registerTool @ index.ts:43

## Upstream Metadata Issues

_none_

## Hard Breakages

_none_

## Target OpenClaw Compat Records

| Metric                   | Value                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Configured path          | /Users/vincentkoc/GIT/_Perso/openclaw                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Status                   | ok                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Compat registry          | ../../openclaw/src/plugins/compat/registry.ts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Compat records           | 56                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Compat status counts     | active:13, deprecated:43                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Record ids               | activation-agent-harness-hint, activation-capability-hint, activation-channel-hint, activation-command-hint, activation-config-path-hint, activation-provider-hint, activation-route-hint, agent-harness-id-alias, agent-harness-sdk-alias, agent-tool-result-harness-alias, approval-capability-approvals-alias, bundled-channel-config-schema-legacy, bundled-plugin-allowlist, bundled-plugin-enablement, bundled-plugin-load-path-aliases, bundled-plugin-vitest-defaults, channel-env-vars, channel-exposure-legacy-aliases, channel-mention-gating-legacy-helpers, channel-native-message-schema-helpers, channel-route-key-aliases, channel-runtime-sdk-alias, channel-target-comparable-aliases, clawdbot-config-type-alias, command-auth-status-builders, disable-persisted-plugin-registry-env, embedded-harness-config-alias, generated-bundled-channel-config-fallback, hook-only-plugin-shape, legacy-before-agent-start, legacy-extension-api-import, legacy-implicit-startup-sidecar, legacy-root-sdk-import, memory-split-registration, openclaw-schema-type-alias, plugin-activate-entrypoint-alias, plugin-install-config-ledger, plugin-owned-web-fetch-config, plugin-owned-web-search-config, plugin-owned-x-search-config, plugin-registry-install-migration-env, plugin-sdk-test-utils-alias, plugin-sdk-testing-barrel, provider-auth-env-vars, provider-discovery-hook-alias, provider-discovery-type-aliases, provider-external-oauth-profiles-hook, provider-static-capabilities-bag, provider-thinking-policy-hooks, provider-web-search-core-wrapper, runtime-config-load-write, runtime-inbound-envelope-alias, runtime-stt-alias, runtime-subagent-get-session-alias, runtime-taskflow-legacy-alias, setup-runtime-fallback |
| Hook registry            | ../../openclaw/src/plugins/hook-types.ts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Hook names               | 35                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| API builder              | ../../openclaw/src/plugins/api-builder.ts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| API registrars           | 48                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Captured registration    | ../../openclaw/src/plugins/captured-registration.ts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Captured registrars      | 26                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Package metadata         | ../../openclaw/package.json                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Plugin SDK exports       | 292                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Manifest types           | ../../openclaw/src/plugins/manifest.ts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Manifest fields          | 35                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Manifest contract fields | 17                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

## Warnings

| Fixture | Code                   | Level   | Message                                    | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Compat record          |
| ------- | ---------------------- | ------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| wecom   | legacy-root-sdk-import | warning | fixture imports the root plugin SDK barrel | openclaw/plugin-sdk @ index.ts:1, openclaw/plugin-sdk @ src/accounts.ts:1, openclaw/plugin-sdk @ src/agent/handler.ts:9, openclaw/plugin-sdk @ src/channel.ts:5, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:17, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:18, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:19, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:20, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:21, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:22, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:23, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:27, openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:30, openclaw/plugin-sdk @ src/config/accounts.ts:5, openclaw/plugin-sdk @ src/config/media.ts:1, openclaw/plugin-sdk @ src/config/network.ts:1, openclaw/plugin-sdk @ src/config/routing.ts:1, openclaw/plugin-sdk @ src/dynamic-agent.ts:8, openclaw/plugin-sdk @ src/gateway-monitor.ts:5, openclaw/plugin-sdk @ src/monitor.ts:6, openclaw/plugin-sdk @ src/monitor/types.ts:2, openclaw/plugin-sdk @ src/onboarding.ts:9, openclaw/plugin-sdk @ src/outbound.ts:1, openclaw/plugin-sdk @ src/runtime.ts:1, openclaw/plugin-sdk @ src/shared/command-auth.ts:1, openclaw/plugin-sdk @ src/ws-adapter.ts:14 | legacy-root-sdk-import |

## Suggestions To OpenClaw Compat Layer

| Fixture | Code                                 | Level      | Message                                                                                                      | Evidence                                                                                                                                                           | Compat record |
| ------- | ------------------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------- |
| wecom   | package-typescript-source-entrypoint | suggestion | package OpenClaw entrypoint resolves to TypeScript source in this fixture checkout                           | extension:index.ts                                                                                                                                                 | -             |
| wecom   | package-dependency-install-required  | suggestion | package declares runtime dependencies that must be installed before cold import                              | @wecom/aibot-node-sdk @ package.json, fast-xml-parser @ package.json, file-type @ package.json, undici @ package.json, zod @ package.json, openclaw @ package.json | -             |
| wecom   | registration-capture-gap             | suggestion | future inspector capture API should record lifecycle, route, gateway, command, and interactive registrations | registerChannel @ index.ts:31, registerHttpRoute @ index.ts:34                                                                                                     | -             |
| wecom   | channel-contract-probe               | suggestion | add channel envelope, config-schema, and runtime metadata probes                                             | registerChannel @ index.ts:31                                                                                                                                      | -             |
| wecom   | runtime-tool-capture                 | suggestion | tool shape is only visible after runtime registration capture                                                | registerTool @ index.ts:43                                                                                                                                         | -             |

## Issue Findings

- P1 **wecom** `inspector-gap` `inspector-follow-up`
  - **registration-capture-gap**: wecom: runtime registrations need capture before contract judgment
  - state: open · compat:none
  - evidence:
    - registerChannel @ index.ts:31
    - registerHttpRoute @ index.ts:34

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **channel-contract-probe**: wecom: channel runtime needs envelope/config probes
  - state: open · compat:none
  - evidence:
    - registerChannel @ index.ts:31

- P2 **wecom** `deprecation-warning` `core-compat-adapter`
  - **legacy-root-sdk-import**: wecom: root plugin SDK barrel is still used by fixtures
  - state: open · compat:deprecated · deprecated
  - evidence:
    - openclaw/plugin-sdk @ index.ts:1
    - openclaw/plugin-sdk @ src/accounts.ts:1
    - openclaw/plugin-sdk @ src/agent/handler.ts:9
    - openclaw/plugin-sdk @ src/channel.ts:5
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:17
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:18
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:19
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:20
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:21
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:22
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:23
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:27
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:30
    - openclaw/plugin-sdk @ src/config/accounts.ts:5
    - openclaw/plugin-sdk @ src/config/media.ts:1
    - openclaw/plugin-sdk @ src/config/network.ts:1
    - openclaw/plugin-sdk @ src/config/routing.ts:1
    - openclaw/plugin-sdk @ src/dynamic-agent.ts:8
    - openclaw/plugin-sdk @ src/gateway-monitor.ts:5
    - openclaw/plugin-sdk @ src/monitor.ts:6
    - openclaw/plugin-sdk @ src/monitor/types.ts:2
    - openclaw/plugin-sdk @ src/onboarding.ts:9
    - openclaw/plugin-sdk @ src/outbound.ts:1
    - openclaw/plugin-sdk @ src/runtime.ts:1
    - openclaw/plugin-sdk @ src/shared/command-auth.ts:1
    - openclaw/plugin-sdk @ src/ws-adapter.ts:14

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **package-dependency-install-required**: wecom: cold import requires isolated dependency installation
  - state: open · compat:none
  - evidence:
    - @wecom/aibot-node-sdk @ package.json
    - fast-xml-parser @ package.json
    - file-type @ package.json
    - undici @ package.json
    - zod @ package.json
    - openclaw @ package.json

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **package-typescript-source-entrypoint**: wecom: cold import needs TypeScript source entrypoint support
  - state: open · compat:none
  - evidence:
    - extension:index.ts

- P2 **wecom** `inspector-gap` `inspector-follow-up`
  - **runtime-tool-capture**: wecom: runtime tool schema needs registration capture
  - state: open · compat:none
  - evidence:
    - registerTool @ index.ts:43

## Contract Probe Backlog

- P1 **wecom** `inspector-capture-api`
  - contract: External inspector capture records service, route, gateway, command, and interactive registrations.
  - id: `api.capture.runtime-registrars:wecom`
  - evidence:
    - registerChannel @ index.ts:31
    - registerHttpRoute @ index.ts:34

- P2 **wecom** `channel-runtime`
  - contract: Channel setup, message envelope, sender metadata, and config schema remain stable.
  - id: `channel.runtime.envelope-config-metadata:wecom`
  - evidence:
    - registerChannel @ index.ts:31

- P2 **wecom** `package-loader`
  - contract: Inspector installs package dependencies in an isolated workspace before cold import.
  - id: `package.entrypoint.isolated-dependency-install:wecom`
  - evidence:
    - @wecom/aibot-node-sdk @ package.json
    - fast-xml-parser @ package.json
    - file-type @ package.json
    - undici @ package.json
    - zod @ package.json
    - openclaw @ package.json

- P2 **wecom** `package-loader`
  - contract: Inspector can compile or load TypeScript source entrypoints before registration capture.
  - id: `package.entrypoint.typescript-loader:wecom`
  - evidence:
    - extension:index.ts

- P2 **wecom** `sdk-alias`
  - contract: Root plugin SDK barrel remains importable or has a machine-readable migration path.
  - id: `sdk.import.root-barrel-cold-import:wecom`
  - evidence:
    - openclaw/plugin-sdk @ index.ts:1
    - openclaw/plugin-sdk @ src/accounts.ts:1
    - openclaw/plugin-sdk @ src/agent/handler.ts:9
    - openclaw/plugin-sdk @ src/channel.ts:5
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:17
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:18
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:19
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:20
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:21
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:22
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:23
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:27
    - openclaw/plugin-sdk @ src/compat/plugin-sdk-shim.ts:30
    - openclaw/plugin-sdk @ src/config/accounts.ts:5
    - openclaw/plugin-sdk @ src/config/media.ts:1
    - openclaw/plugin-sdk @ src/config/network.ts:1
    - openclaw/plugin-sdk @ src/config/routing.ts:1
    - openclaw/plugin-sdk @ src/dynamic-agent.ts:8
    - openclaw/plugin-sdk @ src/gateway-monitor.ts:5
    - openclaw/plugin-sdk @ src/monitor.ts:6
    - openclaw/plugin-sdk @ src/monitor/types.ts:2
    - openclaw/plugin-sdk @ src/onboarding.ts:9
    - openclaw/plugin-sdk @ src/outbound.ts:1
    - openclaw/plugin-sdk @ src/runtime.ts:1
    - openclaw/plugin-sdk @ src/shared/command-auth.ts:1
    - openclaw/plugin-sdk @ src/ws-adapter.ts:14

- P2 **wecom** `tool-runtime`
  - contract: Registered runtime tools expose stable names, input schemas, and result metadata.
  - id: `tool.registration.schema-capture:wecom`
  - evidence:
    - registerTool @ index.ts:43

## Fixture Seam Inventory

| Fixture | Priority | Seams          | Hooks               | Registrations                                    | Manifest contracts |
| ------- | -------- | -------------- | ------------------- | ------------------------------------------------ | ------------------ |
| wecom   | high     | plugin-runtime | before_prompt_build | registerChannel, registerHttpRoute, registerTool | -                  |

## Decision Matrix

| Fixture | Decision            | Seam                 | Action                                                                                               | Evidence                                                                 |
| ------- | ------------------- | -------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| wecom   | inspector-follow-up | cold-import          | Compile TypeScript source or run a loader before cold-importing this fixture entrypoint.             | index.ts                                                                 |
| wecom   | inspector-follow-up | cold-import          | Install runtime dependencies in an isolated workspace before executing this fixture entrypoint.      | @wecom/aibot-node-sdk, fast-xml-parser, file-type, undici, zod, openclaw |
| wecom   | core-compat-adapter | sdk-import           | Keep the root SDK barrel stable or expose a machine-readable migration map before removing aliases.  | openclaw/plugin-sdk                                                      |
| wecom   | inspector-follow-up | registration-capture | Expose or mirror a full public API capture shim before treating these runtime-only seams as covered. | registerChannel, registerHttpRoute                                       |
| wecom   | inspector-follow-up | channel-runtime      | Probe channel setup and message envelope contracts before changing channel runtime payloads.         | registerChannel                                                          |
| wecom   | inspector-follow-up | tool-schema          | Capture registered tool schemas from plugin register() before judging tool compatibility.            | registerTool without manifest contracts.tools                            |

## Raw Logs

| Fixture | Code                    | Level | Message                                                                          | Evidence                                                                                                          | Compat record          |
| ------- | ----------------------- | ----- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------- |
| wecom   | seam-inventory          | log   | observed 1 hooks, 3 registrations, and 0 manifest contracts                      | hook:before_prompt_build, registration:registerChannel, registration:registerHttpRoute, registration:registerTool | -                      |
| wecom   | hook-names-present      | log   | all observed hooks exist in the target OpenClaw hook registry                    | before_prompt_build                                                                                               | -                      |
| wecom   | api-registrars-present  | log   | all observed api.register* calls exist in the target OpenClaw plugin API builder | registerChannel, registerHttpRoute, registerTool                                                                  | -                      |
| wecom   | sdk-exports-present     | log   | all observed plugin SDK imports exist in target OpenClaw package exports         | openclaw/plugin-sdk                                                                                               | -                      |
| wecom   | manifest-fields-checked | log   | plugin manifest fields were compared with target OpenClaw manifest types         | openclaw.plugin.json                                                                                              | -                      |
| wecom   | package-metadata        | log   | selected package metadata for plugin contract checks                             | package.json, @mocrane/wecom, version:2026.3.24-beta                                                              | -                      |
| wecom   | compat-record-present   | log   | target OpenClaw checkout has a matching compat registry record                   | legacy-root-sdk-import, status:deprecated                                                                         | legacy-root-sdk-import |
