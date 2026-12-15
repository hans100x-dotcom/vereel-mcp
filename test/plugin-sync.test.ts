import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("..", import.meta.url));
const claude = join(root, "plugin");
const openai = join(root, "plugin-openai");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

describe("plugin folders", () => {
  it("keep the Claude plugin free of the OpenAI manifests", () => {
    const names = files(claude).map((f) => relative(claude, f));
    expect(names).not.toContain("mcp.json");
    expect(names).not.toContain("plugin.json");
  });

  it("share the same skills, icon and LICENSE (run npm run sync-openai-plugin)", () => {
    const shared = [
      ...files(join(claude, "skills")).map((f) => relative(claude, f)),
      "assets/icon.png",
      "LICENSE",
    ];
    const copied = files(join(openai, "skills")).map((f) => relative(openai, f));
    expect(copied.sort()).toEqual(shared.filter((f) => f.startsWith("skills")).sort());
    for (const f of shared) {
      expect(readFileSync(join(openai, f)).equals(readFileSync(join(claude, f))), f).toBe(true);
    }
  });

  it("give both manifests the same version", () => {
    const a = JSON.parse(readFileSync(join(claude, ".claude-plugin/plugin.json"), "utf8"));
    const b = JSON.parse(readFileSync(join(openai, "plugin.json"), "utf8"));
    expect(b.version).toBe(a.version);
  });
});
