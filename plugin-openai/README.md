# Vereel plugin for ChatGPT and Codex

The OpenAI package of the Vereel plugin: `plugin.json` (agent-plugins manifest, listing
under `extensions.com.openai.interface`) and `mcp.json` (the hosted server at
`https://www.vereel.com/api/mcp`, with OAuth under `extensions.com.openai.auth`).

It lives apart from [`../plugin/`](../plugin/), the Claude plugin, because the Claude
directory refuses an MCP config with `oauth` from organizations that are not Verified.

`skills/`, `assets/icon.png` and `LICENSE` are copies of the ones in `../plugin/`. Change
them there, then run `npm run sync-openai-plugin`; `test/plugin-sync.test.ts` fails while
the two differ.
