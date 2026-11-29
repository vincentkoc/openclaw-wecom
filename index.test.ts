import { describe, expect, it, vi } from "vitest";
import type { OpenClawPluginApi } from "openclaw/plugin-sdk";
import plugin from "./index.js";
import manifest from "./openclaw.plugin.json" with { type: "json" };

describe("wecom plugin register", () => {
  it("accepts an empty plugin configuration and rejects unknown settings", () => {
    const schema = plugin.configSchema;
    expect(schema.safeParse?.({}).success).toBe(true);
    expect(schema.safeParse?.({ unexpected: true }).success).toBe(false);
    expect(schema.jsonSchema).toMatchObject({ type: "object", additionalProperties: false });
  });

  it("registers both recommended and legacy webhook route prefixes", () => {
    const registerChannel = vi.fn();
    const registerHttpRoute = vi.fn();
    const registerTool = vi.fn();
    const on = vi.fn();
    const api = {
      runtime: {},
      registerChannel,
      registerHttpRoute,
      registerTool,
      on,
    } as unknown as OpenClawPluginApi;

    plugin.register(api);

    expect(registerChannel).toHaveBeenCalledTimes(1);
    const [{ plugin: channel }] = registerChannel.mock.calls[0];
    expect(manifest.channelConfigs.wecom.schema).toEqual(channel.configSchema.schema);
    expect(registerHttpRoute).toHaveBeenCalledTimes(2);
    expect(registerHttpRoute).toHaveBeenCalledWith(
      expect.objectContaining({
        path: "/plugins/wecom",
        auth: "plugin",
        match: "prefix",
      }),
    );
    expect(registerHttpRoute).toHaveBeenCalledWith(
      expect.objectContaining({
        path: "/wecom",
        auth: "plugin",
        match: "prefix",
      }),
    );
  });

  it("registers wecom_mcp tool", () => {
    const registerChannel = vi.fn();
    const registerHttpRoute = vi.fn();
    const registerTool = vi.fn();
    const on = vi.fn();
    const api = {
      runtime: {},
      registerChannel,
      registerHttpRoute,
      registerTool,
      on,
    } as unknown as OpenClawPluginApi;

    plugin.register(api);

    expect(registerTool).toHaveBeenCalledTimes(1);
    expect(manifest.contracts.tools).toEqual(registerTool.mock.calls.map(([, options]) => options.name));
    expect(registerTool).toHaveBeenCalledWith(
      expect.anything(),
      { name: "wecom_mcp" },
    );
  });

  it("injects MEDIA prompt only for wecom channel via before_prompt_build", () => {
    const registerChannel = vi.fn();
    const registerHttpRoute = vi.fn();
    const registerTool = vi.fn();
    const on = vi.fn();
    const api = {
      runtime: {},
      registerChannel,
      registerHttpRoute,
      registerTool,
      on,
    } as unknown as OpenClawPluginApi;

    plugin.register(api);

    // Should register before_prompt_build listener
    expect(on).toHaveBeenCalledTimes(1);
    expect(on).toHaveBeenCalledWith("before_prompt_build", expect.any(Function));

    const handler = on.mock.calls[0][1];

    // Non-wecom channel: should return undefined (no injection)
    expect(handler({}, { channelId: "telegram" })).toBeUndefined();
    expect(handler({}, { channelId: "discord" })).toBeUndefined();
    expect(handler({}, {})).toBeUndefined();

    // Wecom channel: should return systemPrompt with MEDIA instructions
    const result = handler({}, { channelId: "wecom" });
    expect(result).toBeDefined();
    expect(result.systemPrompt).toContain("MEDIA:");
    expect(result.systemPrompt).toContain("【发送文件/图片/视频/语音】");
    expect(result.systemPrompt).toContain("【文件大小限制】");
  });
});
