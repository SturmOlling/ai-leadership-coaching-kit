# AI Leadership Coaching Kit

Open-source 1:1 playbooks, drop-in AI coaching prompts, an Agent Skill, and a zero-dependency MCP server for leaders managing employees who build their own AI tools outside IT (shadow AI, vibe coding, homemade scripts and apps).

Available in **English** and **Danish** (*skygge-AI*, *vibe coding*, *egne AI-værktøjer uden om IT*).

Created by **Tue Beck Saarie** ([mrbeck.dk](https://mrbeck.dk)), originator of **Skaberskiftet / The Creator Shift**, **Låst kerne, åben kant / Locked Core, Open Edge**, and [Khoric Design](https://mrbeck.dk/en/khoric/).

---

## Why this kit exists

When a capable employee starts building their own tools with AI, the old management playbook breaks in the first two minutes. Blanket bans push the work onto personal accounts. Sending a two-hour prototype into next quarter's backlog kills ownership. Telling them to "just use Copilot" signals that leadership hasn't built anything with AI themselves.

This kit packages a concrete, field-tested method so both **human leaders** and **AI assistants** (ChatGPT, Claude, Gemini, Microsoft Copilot, and MCP-enabled agents) can run sharper 1:1 preparation and rehearsal conversations:

- **The Creator Shift (*Skaberskiftet*):** the employee has moved; the organisation still moves at its old speed. Once you can make a draft in three minutes, a two-week wait feels artificial.
- **Locked Core, Open Edge (*Låst kerne, åben kant*):** lock down the few things that must never go wrong (customer data, personal data, finance, legal obligations, production systems). Keep everything outside that circle (prototypes with dummy data, drafts, small experiments) open and visible.
- **Five concrete 1:1 moves:** acknowledge the initiative, draw the core/edge line, bring the tool into the open, ask what they rejected, and praise ownership all the way through.

Canonical playbooks on mrbeck.dk:
- **Danish:** [1:1-samtalen med en medarbejder, der bygger med AI](https://mrbeck.dk/artikler/1-til-1-samtale-med-ai-medarbejder/)
- **English:** [The 1:1 with an Employee Who Builds with AI](https://mrbeck.dk/en/articles/1-on-1-with-an-ai-building-employee/)

---

## What's in the kit

| Path | Use it for |
| --- | --- |
| [`playbooks/da/1-til-1-skygge-ai-og-egne-vaerktoejer.md`](playbooks/da/1-til-1-skygge-ai-og-egne-vaerktoejer.md) | Complete Danish field manual: diagnostic table, 3 things not to say, 5 steps (*Låst kerne, åben kant*) |
| [`playbooks/en/1-on-1-shadow-ai-and-homemade-tools.md`](playbooks/en/1-on-1-shadow-ai-and-homemade-tools.md) | Complete English field manual: diagnostic table, 3 things not to say, 5 steps (*Locked Core, Open Edge*) |
| [`prompts/da/1-til-1-samtalecoach.md`](prompts/da/1-til-1-samtalecoach.md) | Drop-in Danish system prompt for a Custom GPT, Claude Project, Gemini Gem, or Copilot Agent |
| [`prompts/en/1-on-1-conversation-coach.md`](prompts/en/1-on-1-conversation-coach.md) | Drop-in English system prompt for a Custom GPT, Claude Project, Gemini Gem, or Copilot Agent |
| [`prompts/da/rollespil-ai-medarbejder.md`](prompts/da/rollespil-ai-medarbejder.md) | Danish roleplay simulator: practice the 1:1 against a realistic AI-building employee, then get debriefed |
| [`prompts/en/roleplay-ai-builder-employee.md`](prompts/en/roleplay-ai-builder-employee.md) | English roleplay simulator: practice the 1:1, then get debriefed against the 5 steps |
| [`skill/ai-leadership-1on1/SKILL.md`](skill/ai-leadership-1on1/SKILL.md) | Agent Skill for Claude Code, Codex, Antigravity, and other `SKILL.md`-compatible agents |
| [`mcp-server/`](mcp-server/) | Zero-dependency Node.js MCP server (`prepare_ai_1on1`, `diagnose_shadow_ai`, rehearsal prompts) |

---

## Quickstart (30 seconds)

### 1. ChatGPT (Custom GPT), Claude (Project), Gemini (Gem), or Microsoft Copilot (Agent)
1. Open [`prompts/da/1-til-1-samtalecoach.md`](prompts/da/1-til-1-samtalecoach.md) (Danish) or [`prompts/en/1-on-1-conversation-coach.md`](prompts/en/1-on-1-conversation-coach.md) (English).
2. Paste the prompt into your Custom GPT instructions, Claude Project instructions, Gemini Gem instructions, or Copilot Agent instructions.
3. Optionally attach the matching playbook from `playbooks/` as knowledge.
4. Start a chat and describe the employee or situation you're preparing for.

### 2. Practice the conversation first (Roleplay mode)
Paste [`prompts/da/rollespil-ai-medarbejder.md`](prompts/da/rollespil-ai-medarbejder.md) or [`prompts/en/roleplay-ai-builder-employee.md`](prompts/en/roleplay-ai-builder-employee.md) into a fresh chat. The model plays your employee for 5 to 6 turns and then scores how well you protected the core without killing their initiative.

### 3. MCP server (Claude Desktop, Cursor, ChatGPT Developer Mode, MCP clients)
No `npm install` needed (requires Node.js 18+):

```bash
git clone https://github.com/SturmOlling/ai-leadership-coaching-kit.git
node ai-leadership-coaching-kit/mcp-server/index.mjs
```

See [`mcp-server/README.md`](mcp-server/README.md) for copy-paste JSON config.

### 4. Agent Skill (`SKILL.md`)
Copy `skill/ai-leadership-1on1/` into your agent's skills directory (for example `~/.claude/skills/ai-leadership-1on1/` or `.agents/skills/ai-leadership-1on1/`).

---

## Dansk kort fortalt

Dette open source-kit er til ledere, HR-partnere og AI-ambassadører, der vil forberede 1:1-samtaler om **skygge-AI**, **vibe coding** og medarbejdere, der **bygger egne AI-værktøjer uden om IT**.

Du kan lægge prompten direkte i en Custom GPT, et Claude-projekt, en Gemini Gem eller en Copilot-agent, eller køre MCP-serveren lokalt. Metoden bygger på **Skaberskiftet** og **Låst kerne, åben kant** fra [mrbeck.dk](https://mrbeck.dk/artikler/1-til-1-samtale-med-ai-medarbejder/).

---

## Go deeper

- **Build something small with AI yourself (1:1 course for leaders, 4 hours over 4 weeks, no coding required):** [Gå forrest med AI (DA)](https://mrbeck.dk/gaa-forrest-med-ai/) | [Lead from the Front with AI (EN)](https://mrbeck.dk/en/lead-from-the-front-with-ai/)
- **Feel the dilemma in 10 minutes (free browser game):** [Bliv forfremmet (DA)](https://mrbeck.dk/get-promoted/?lang=da) | [Get Promoted (EN)](https://mrbeck.dk/get-promoted/?lang=en)
- **Talk for leadership teams:** [Når alle kan skabe (DA)](https://mrbeck.dk/naar-alle-kan-skabe/organisation/) | [When Everyone Can Create (EN)](https://mrbeck.dk/en/when-everyone-can-create/organisations/)

## License & attribution

- Code in `mcp-server/` is licensed under the **MIT License**.
- Playbooks, prompts, and skills are licensed under **CC-BY-4.0**: free to use, adapt, and deploy inside your organisation or AI assistants, with credit to **Tue Beck Saarie ([mrbeck.dk](https://mrbeck.dk))**.
