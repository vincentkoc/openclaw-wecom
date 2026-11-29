/**
 * OpenClaw Plugin SDK 兼容 Shim — 同步接口
 *
 * 解决 v2026.3.23 中 plugin-sdk 子路径重构导致部分符号从主入口消失的问题。
 *
 * 策略：
 * 1. 纯类型 → 直接从 `openclaw/plugin-sdk` 主入口重导出（所有版本均可）
 * 2. DEFAULT_ACCOUNT_ID → 硬编码常量 "default"（所有版本一致）
 * 3. 插件配置 schema 与账号配置函数 → 同步加载公开 core 子路径或旧版主入口
 * 4. readJsonFileWithFallback / writeJsonFileAtomically / withFileLock
 *    → 异步解析（仅 mcp-config.ts 需要，该模块中函数本身就是 async）
 * 5. promptAccountId → 异步解析（仅 onboarding.ts 需要，configure 回调本身是 async）
 */

import { createRequire } from "node:module";

// ─── 类型重导出 ───
export type { OpenClawConfig } from "openclaw/plugin-sdk";
export type { PluginRuntime } from "openclaw/plugin-sdk";
export type { OpenClawPluginApi } from "openclaw/plugin-sdk";
export type { ChannelPlugin, ChannelConfigSchema } from "openclaw/plugin-sdk";
export type { ChannelAccountSnapshot } from "openclaw/plugin-sdk";
export type { ChannelGatewayContext } from "openclaw/plugin-sdk";
export type { WizardPrompter } from "openclaw/plugin-sdk";
export type {
  ChannelOutboundAdapter,
  ChannelOutboundContext,
} from "openclaw/plugin-sdk";

type ConfigSdk = Pick<
  typeof import("openclaw/plugin-sdk"),
  "emptyPluginConfigSchema" | "deleteAccountFromConfigSection" | "setAccountEnabledInConfigSection"
>;

const requireSdk = createRequire(import.meta.url);

function loadConfigSdk(): ConfigSdk {
  for (const specifier of [
    "openclaw/plugin-sdk/core",
    "openclaw/plugin-sdk/channel-plugin-common",
    "openclaw/plugin-sdk",
  ]) {
    let entry: string;
    try {
      entry = requireSdk.resolve(specifier);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ERR_PACKAGE_PATH_NOT_EXPORTED") continue;
      throw error;
    }

    // 早期 core 已经导出 schema，但账号操作仍在旧版主入口。
    const sdk: Partial<ConfigSdk> = requireSdk(entry);
    if (
      typeof sdk.emptyPluginConfigSchema === "function" &&
      typeof sdk.deleteAccountFromConfigSection === "function" &&
      typeof sdk.setAccountEnabledInConfigSection === "function"
    ) {
      return sdk as ConfigSdk;
    }
  }
  throw new Error("[wecom-compat] OpenClaw SDK does not export the required plugin config helpers.");
}

export const {
  emptyPluginConfigSchema,
  deleteAccountFromConfigSection,
  setAccountEnabledInConfigSection,
} = loadConfigSdk();

// ─── DEFAULT_ACCOUNT_ID ───
export const DEFAULT_ACCOUNT_ID = "default";

// ─── 安全动态导入 ───
async function tryImport<T>(specifier: string): Promise<T | undefined> {
  try {
    return await import(specifier) as T;
  } catch {
    return undefined;
  }
}

// ────────────────────────────────────────────────────
// promptAccountId (仅 onboarding.ts 需要，异步调用)
// ────────────────────────────────────────────────────
type PromptAccountIdFn = (params: {
  cfg: unknown;
  prompter: unknown;
  label: string;
  currentId: string;
  listAccountIds: (cfg: unknown) => string[];
  defaultAccountId: string;
}) => Promise<string>;

let _promptAccountId: PromptAccountIdFn | undefined;

export async function resolvePromptAccountId(): Promise<PromptAccountIdFn> {
  if (_promptAccountId) return _promptAccountId;

  for (const subpath of [
    "openclaw/plugin-sdk/setup",
    "openclaw/plugin-sdk/matrix",
    "openclaw/plugin-sdk/channel-setup",
    "openclaw/plugin-sdk",
  ]) {
    const mod = await tryImport<{ promptAccountId?: PromptAccountIdFn }>(subpath);
    if (mod?.promptAccountId) {
      _promptAccountId = mod.promptAccountId;
      return _promptAccountId;
    }
  }

  // 兜底实现
  _promptAccountId = async (params) => params.currentId || params.defaultAccountId;
  return _promptAccountId;
}

// ────────────────────────────────────────────────────
// readJsonFileWithFallback / writeJsonFileAtomically / withFileLock
// (仅 mcp-config.ts 需要，函数本身为 async)
// ────────────────────────────────────────────────────
type FileLockFn = <T>(
  filePath: string,
  options: unknown,
  fn: () => Promise<T>,
) => Promise<T>;

type ReadJsonFn = <T>(
  filePath: string,
  fallback: T,
) => Promise<{ value: T; exists: boolean }>;

type WriteJsonFn = (filePath: string, value: unknown) => Promise<void>;

export type FileIoHelpers = {
  withFileLock: FileLockFn;
  readJsonFileWithFallback: ReadJsonFn;
  writeJsonFileAtomically: WriteJsonFn;
};

let _fileIo: FileIoHelpers | undefined;

export async function resolveFileIoHelpers(): Promise<FileIoHelpers> {
  if (_fileIo) return _fileIo;

  const jsonStore = await tryImport<Partial<FileIoHelpers>>("openclaw/plugin-sdk/json-store");
  const msteams = await tryImport<{ withFileLock?: FileLockFn }>("openclaw/plugin-sdk/msteams");

  const readFn = jsonStore?.readJsonFileWithFallback;
  const writeFn = jsonStore?.writeJsonFileAtomically;
  const lockFn = msteams?.withFileLock;

  if (readFn && writeFn && lockFn) {
    _fileIo = { readJsonFileWithFallback: readFn, writeJsonFileAtomically: writeFn, withFileLock: lockFn };
    return _fileIo;
  }

  // ── Node.js 原生回退实现 ──
  const fs = await import("node:fs/promises");
  const nodePath = await import("node:path");

  const fallbackRead: ReadJsonFn = async <T>(filePath: string, fallback: T) => {
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      return { value: JSON.parse(raw) as T, exists: true };
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") {
        return { value: fallback, exists: false };
      }
      return { value: fallback, exists: false };
    }
  };

  const fallbackWrite: WriteJsonFn = async (filePath: string, value: unknown) => {
    const dir = nodePath.dirname(filePath);
    await fs.mkdir(dir, { recursive: true, mode: 0o700 });
    const content = JSON.stringify(value, null, 2) + "\n";
    const tmpPath = `${filePath}.tmp.${process.pid}`;
    await fs.writeFile(tmpPath, content, { mode: 0o600 });
    await fs.rename(tmpPath, filePath);
  };

  const fallbackLock: FileLockFn = async <T>(
    _filePath: string,
    _options: unknown,
    fn: () => Promise<T>,
  ): Promise<T> => fn();

  _fileIo = {
    readJsonFileWithFallback: readFn ?? fallbackRead,
    writeJsonFileAtomically: writeFn ?? fallbackWrite,
    withFileLock: lockFn ?? fallbackLock,
  };
  return _fileIo;
}
