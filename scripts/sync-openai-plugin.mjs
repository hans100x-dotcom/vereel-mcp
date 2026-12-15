// Copies the files the Claude and OpenAI plugin folders share from plugin/ to plugin-openai/.
import { cpSync, rmSync } from "node:fs";

const from = new URL("../plugin/", import.meta.url);
const to = new URL("../plugin-openai/", import.meta.url);

rmSync(new URL("skills/", to), { recursive: true, force: true });
cpSync(new URL("skills/", from), new URL("skills/", to), { recursive: true });
cpSync(new URL("assets/icon.png", from), new URL("assets/icon.png", to));
cpSync(new URL("LICENSE", from), new URL("LICENSE", to));
console.log("plugin-openai/ now has the skills, icon and LICENSE of plugin/");
