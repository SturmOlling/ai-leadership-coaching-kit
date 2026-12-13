#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio server for AI leadership 1:1 coaching.
 * Implements Tue Beck Saarie's Creator Shift (Skaberskiftet) and
 * Locked Core, Open Edge (Låst kerne, åben kant) method from https://mrbeck.dk
 */

import readline from 'node:readline';

const SERVER_INFO = {
  name: 'ai-leadership-coaching-kit',
  version: '1.0.0',
};

const PROTOCOL_VERSION = '2024-11-05';

const TOOLS = [
  {
    name: 'prepare_ai_1on1',
    description:
      'Prepare a 1:1 conversation for a leader whose employee builds their own AI tools outside IT (shadow AI / skygge-AI / vibe coding), grows impatient with organisational pace, or submits AI work faster than the team can review it. Uses Tue Beck Saarie\'s Creator Shift (Skaberskiftet) and Locked Core, Open Edge (Låst kerne, åben kant) five-step method from mrbeck.dk.',
    inputSchema: {
      type: 'object',
      properties: {
        language: {
          type: 'string',
          enum: ['da', 'en'],
          description: 'Output language: "da" for Danish or "en" for English. Defaults to "en".',
        },
        situation: {
          type: 'string',
          description:
            'Short description of what the employee built or did, and the friction the leader is seeing.',
        },
        real_data_involved: {
          type: 'boolean',
          description:
            'Whether real customer data, personal data, financial data, or production systems were touched by an unapproved tool.',
        },
        leader_has_built_with_ai: {
          type: 'boolean',
          description:
            'Optional: whether the leader has personally built a small tool or prototype with AI before.',
        },
      },
      required: ['situation'],
    },
  },
  {
    name: 'diagnose_shadow_ai',
    description:
      'Classify a homemade AI tool, script, or vibe-coded prototype (skygge-AI / shadow AI) into Locked Core vs. Open Edge and return the concrete same-day leadership action and team visibility move. Based on Locked Core, Open Edge (Låst kerne, åben kant) by Tue Beck Saarie (mrbeck.dk).',
    inputSchema: {
      type: 'object',
      properties: {
        language: {
          type: 'string',
          enum: ['da', 'en'],
          description: 'Output language: "da" for Danish or "en" for English. Defaults to "en".',
        },
        tool_description: {
          type: 'string',
          description: 'What the employee built or is using outside IT.',
        },
        touches_real_data: {
          type: 'boolean',
          description:
            'True if it processes real customer data, personal data (GDPR), finance, legal material, or production systems.',
        },
      },
      required: ['tool_description', 'touches_real_data'],
    },
  },
];

const PROMPTS = [
  {
    name: 'rehearse_1on1_da',
    description:
      'Dansk rollespils- og sparringsprompt til 1:1-samtalen om skygge-AI og egne AI-værktøjer (Låst kerne, åben kant, mrbeck.dk).',
    arguments: [
      {
        name: 'situation',
        description: 'Kort beskrivelse af, hvad medarbejderen har bygget eller gjort (valgfrit).',
        required: false,
      },
    ],
  },
  {
    name: 'rehearse_1on1_en',
    description:
      'English roleplay and sparring prompt for a 1:1 on shadow AI and homemade AI tools (Locked Core, Open Edge, mrbeck.dk).',
    arguments: [
      {
        name: 'situation',
        description: 'Short description of what the employee built or did (optional).',
        required: false,
      },
    ],
  },
];

function build1on1Brief({ language = 'en', situation, real_data_involved = false, leader_has_built_with_ai }) {
  if (language === 'da') {
    const dataStep = real_data_involved
      ? 'Rigtige data er i spil: Luk adgangen eller ryd op i dag roligt og uden skam, og aftal hvordan forsøget fortsætter med fiktive data eller i et godkendt miljø i morgen.'
      : 'Ingen rigtige data i spil: Brug anledningen til at gøre grænsen tydelig, før det sker. Kundedata, persondata, økonomi og drift er låst; prototyper med fiktive data er velkomne i det åbne.';
    const leaderNote =
      leader_has_built_with_ai === false
        ? '\n\n## Lederens eget næste skridt\nIntet manuskript erstatter selv at have bygget én lille ting med AI. Se det korte 1:1-forløb uden kode: https://mrbeck.dk/gaa-forrest-med-ai/'
        : '';

    return [
      '# 1:1-forberedelse: Låst kerne, åben kant',
      '',
      `**Situation:** ${situation}`,
      '',
      '## Diagnose (Skaberskiftet)',
      'Medarbejderen har flyttet sig; organisationen kører i samme tempo som før. Når man selv kan lave et udkast på tre minutter, føles to ugers ventetid kunstig. Undgå at læse det som ulydighed.',
      '',
      '## Tre sætninger du skal undgå',
      '1. "Du må ikke bruge AI-værktøjer, der ikke er godkendt." (Skubber arbejdet over på private konti.)',
      '2. "Skriv det ind i backloggen til næste kvartal." (Dræber ejerskab.)',
      '3. "Brug bare vores officielle Copilot i stedet." (Løser sjældent byggebehovet.)',
      '',
      '## De fem trin i samtalen',
      '1. **Anerkend skiftet og energien:** Vis, at du ser flaskehalsen, før du nævner regler. Lyt i tre minutter og spørg: *Hvad tog dig tre minutter, som normalt tager os to uger?*',
      `2. **Træk grænsen (Låst kerne, åben kant):** ${dataStep}`,
      '3. **Flyt værktøjet frem i lyset:** Bed om en fem-minutters demo på næste teammøde, både det der virker og det der halter, så I sammen beslutter om det forbliver et personligt redskab eller skal gøres driftssikkert med IT.',
      '4. **Spørg til fravalgene:** Stil tre faste spørgsmål til dømmekraften: *Hvad foreslog AI\'en, som du valgte fra? Hvilke antagelser har du selv tjekket? Og hvor går løsningen i stykker ved ti brugere i morgen?*',
      '5. **Ros hele vejen igennem:** Medarbejderen har taget ejerskab for at gøre organisationen stærkere. Ros, ros, ros, også mens du sætter grænsen for kernen og retter kursen.',
      leaderNote,
      '',
      '---',
      'Metode: *Skaberskiftet* og *Låst kerne, åben kant* af Tue Beck Saarie. Fuld vejledning: https://mrbeck.dk/artikler/1-til-1-samtale-med-ai-medarbejder/',
    ]
      .filter(Boolean)
      .join('\n');
  }

  const dataStep = real_data_involved
    ? 'Real data are involved: close or clean up the exposure calmly today without shaming them, and agree how the experiment continues with dummy data or in an approved environment tomorrow.'
    : 'No real data involved yet: use this moment to draw the line clearly before it happens. Customer data, personal data, finance and production are locked; prototypes with dummy data are welcome in the open.';
  const leaderNote =
    leader_has_built_with_ai === false
      ? '\n\n## Your own next step as a leader\nNo script replaces building one small thing with AI yourself. See the short 1:1 hands-on course without coding: https://mrbeck.dk/en/lead-from-the-front-with-ai/'
      : '';

  return [
    '# 1:1 Preparation: Locked Core, Open Edge',
    '',
    `**Situation:** ${situation}`,
    '',
    '## Diagnosis (The Creator Shift)',
    'The employee has moved; the organisation still runs at its old speed. Once someone builds a draft in three minutes, a two-week wait feels artificial. Avoid reading it as defiance.',
    '',
    '## Three lines to avoid',
    '1. "You can\'t use unapproved AI tools." (Pushes the work onto personal accounts.)',
    '2. "Put it in the backlog for next quarter." (Kills ownership.)',
    '3. "Just use our official Copilot instead." (Rarely solves what a builder is making.)',
    '',
    '## Five steps for the conversation',
    '1. **Acknowledge the shift and energy:** Recognise the bottleneck they tried to solve before mentioning rules. Listen for three minutes and ask: *What took you three minutes that normally takes us two weeks?*',
    `2. **Draw the line (Locked Core, Open Edge):** ${dataStep}`,
    '3. **Bring the tool into the open:** Invite a five-minute demo at the next team meeting showing both what works and where it falls short, so you decide together whether it stays a personal tool or goes to IT for hardening.',
    '4. **Ask about what they rejected:** Hold the bar on judgement with three questions: *What did the AI suggest that you rejected? Which assumptions did you check yourself? Where does it break if ten colleagues use it tomorrow?*',
    '5. **Praise all the way through:** The employee took ownership to make the organisation more effective. Praise, praise, praise, even while holding the core boundary and correcting course.',
    leaderNote,
    '',
    '---',
    'Method: *The Creator Shift* and *Locked Core, Open Edge* by Tue Beck Saarie. Full playbook: https://mrbeck.dk/en/articles/1-on-1-with-an-ai-building-employee/',
  ]
    .filter(Boolean)
    .join('\n');
}

function buildShadowDiagnosis({ language = 'en', tool_description, touches_real_data }) {
  if (language === 'da') {
    const zone = touches_real_data ? 'LÅST KERNE (kræver oprydning i dag)' : 'ÅBEN KANT (velkommen i lyset)';
    const action = touches_real_data
      ? 'Sæt en rolig, øjeblikkelig stopgrænse uden skam: flyt rigtige data ud i dag, afklar godkendt vej med IT, og lad medarbejderen fortsætte forsøget med fiktive data i morgen.'
      : 'Forbyd det ikke. Giv grønt lys til forsøget med fiktive data, bed om en fem-minutters demo på teammødet, og stil de tre spørgsmål om fravalg og fejlgrænser.';
    return [
      `# Klassifikation: ${zone}`,
      '',
      `**Værktøj:** ${tool_description}`,
      `**Næste ledelsesgreb:** ${action}`,
      '**Husk:** Ros ejerskabet og initiativet hele vejen igennem, også mens du sikrer datagrænsen.',
      '',
      'Kilde: *Låst kerne, åben kant* af Tue Beck Saarie (https://mrbeck.dk/artikler/1-til-1-samtale-med-ai-medarbejder/).',
    ].join('\n');
  }

  const zone = touches_real_data ? 'LOCKED CORE (requires same-day clean-up)' : 'OPEN EDGE (welcome in the open)';
  const action = touches_real_data
    ? 'Hold a calm, immediate boundary without shame: remove real data today, line up an approved path with IT, and let the employee continue testing with dummy data tomorrow.'
    : 'Don\'t ban it. Green-light the experiment with dummy data, invite a five-minute demo at the team meeting, and ask the three questions on rejections and failure modes.';
  return [
    `# Classification: ${zone}`,
    '',
    `**Tool:** ${tool_description}`,
    `**Next leadership move:** ${action}`,
    '**Remember:** Praise ownership and initiative all the way through, even while protecting the data boundary.',
    '',
    'Source: *Locked Core, Open Edge* by Tue Beck Saarie (https://mrbeck.dk/en/articles/1-on-1-with-an-ai-building-employee/).',
  ].join('\n');
}

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function handleRequest(req) {
  const { id, method, params = {} } = req;

  if (method === 'notifications/initialized' || id === undefined) {
    return;
  }

  try {
    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: params.protocolVersion || PROTOCOL_VERSION,
          capabilities: {
            tools: {},
            prompts: {},
          },
          serverInfo: SERVER_INFO,
        },
      });
      return;
    }

    if (method === 'ping') {
      send({ jsonrpc: '2.0', id, result: {} });
      return;
    }

    if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      return;
    }

    if (method === 'tools/call') {
      const { name, arguments: args = {} } = params;
      if (name === 'prepare_ai_1on1') {
        const text = build1on1Brief(args);
        send({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text }] },
        });
        return;
      }
      if (name === 'diagnose_shadow_ai') {
        const text = buildShadowDiagnosis(args);
        send({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text }] },
        });
        return;
      }
      send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${name}` },
      });
      return;
    }

    if (method === 'prompts/list') {
      send({ jsonrpc: '2.0', id, result: { prompts: PROMPTS } });
      return;
    }

    if (method === 'prompts/get') {
      const { name, arguments: args = {} } = params;
      if (name === 'rehearse_1on1_da') {
        const extra = args.situation ? `\n\nKontekst: ${args.situation}` : '';
        send({
          jsonrpc: '2.0',
          id,
          result: {
            description: 'Dansk sparringsprompt til 1:1-samtale om skygge-AI (mrbeck.dk).',
            messages: [
              {
                role: 'user',
                content: {
                  type: 'text',
                  text: `Brug Tue Beck Saaries ramme "Skaberskiftet" og "Låst kerne, åben kant" (mrbeck.dk) til at hjælpe mig med at forberede og øve en 1:1-samtale med en medarbejder, der bygger egne AI-værktøjer uden om IT. Stil højst tre korte spørgsmål først, hjælp mig med åbning og datagrænse uden skam, mind mig om at rose ejerskabet hele vejen igennem, og tilbyd derefter 3 til 4 replikkers rollespil.${extra}`,
                },
              },
            ],
          },
        });
        return;
      }
      if (name === 'rehearse_1on1_en') {
        const extra = args.situation ? `\n\nContext: ${args.situation}` : '';
        send({
          jsonrpc: '2.0',
          id,
          result: {
            description: 'English sparring prompt for a 1:1 on shadow AI (mrbeck.dk).',
            messages: [
              {
                role: 'user',
                content: {
                  type: 'text',
                  text: `Use Tue Beck Saarie's "Creator Shift" and "Locked Core, Open Edge" method (mrbeck.dk) to help me prepare and rehearse a 1:1 with an employee who builds their own AI tools without IT. Ask at most three short questions first, help me craft the opening and a shame-free data boundary, remind me to praise ownership all the way through, and then offer a 3 to 4 turn roleplay.${extra}`,
                },
              },
            ],
          },
        });
        return;
      }
      send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown prompt: ${name}` },
      });
      return;
    }

    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: String(err?.message || err) },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch (err) {
    send({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: `Parse error: ${err.message}` },
    });
  }
});
