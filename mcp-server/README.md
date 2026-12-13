# AI Leadership Coaching MCP Server

A zero-dependency Node.js (`>=18`) Model Context Protocol (MCP) server exposing Tue Beck Saarie's **Creator Shift (*Skaberskiftet*)** and **Locked Core, Open Edge (*Låst kerne, åben kant*)** method as live tools and prompts for any MCP-compatible AI client.

## Tools exposed

- **`prepare_ai_1on1`** (`language`: `"da" | "en"`, `situation`, `real_data_involved?`, `leader_has_built_with_ai?`): returns a tailored five-step 1:1 preparation brief, traps to avoid, and next moves.
- **`diagnose_shadow_ai`** (`language`: `"da" | "en"`, `tool_description`, `touches_real_data`): classifies a homemade AI tool into **Locked Core** vs. **Open Edge** and gives the immediate leadership move.

## Prompts exposed

- **`rehearse_1on1_da`**: Danish coaching and roleplay prompt.
- **`rehearse_1on1_en`**: English coaching and roleplay prompt.

## Setup (Claude Desktop, Cursor, or any stdio MCP client)

Clone this repository and add the server to your MCP config (replace `/path/to/` with your local path):

```json
{
  "mcpServers": {
    "ai-leadership-coaching-kit": {
      "command": "node",
      "args": ["/path/to/ai-leadership-coaching-kit/mcp-server/index.mjs"]
    }
  }
}
```

No `npm install` required.

Canonical playbooks: [mrbeck.dk/artikler/1-til-1-samtale-med-ai-medarbejder/](https://mrbeck.dk/artikler/1-til-1-samtale-med-ai-medarbejder/) (DA) and [mrbeck.dk/en/articles/1-on-1-with-an-ai-building-employee/](https://mrbeck.dk/en/articles/1-on-1-with-an-ai-building-employee/) (EN).
