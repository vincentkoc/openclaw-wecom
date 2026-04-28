# OpenClaw Plugin Issue Findings

Generated: deterministic
Status: PASS

## Triage Summary

| Metric               | Value |
| -------------------- | ----- |
| Issue findings       | 6     |
| P0                   | 0     |
| P1                   | 1     |
| Live issues          | 0     |
| Live P0 issues       | 0     |
| Compat gaps          | 0     |
| Deprecation warnings | 1     |
| Inspector gaps       | 5     |
| Upstream metadata    | 0     |
| Contract probes      | 6     |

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

## Issues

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
