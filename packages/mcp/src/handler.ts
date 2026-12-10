/**
 * Serveur MCP sans état, transport « Streamable HTTP » : une requête POST JSON-RPC, une réponse JSON.
 * Pas de session ni de flux SSE : chaque appel d'outil est un calcul pur et instantané.
 * N'utilise que Request/Response, donc tourne sur Cloudflare Workers, Deno, Bun et Node 18+.
 */
import { Validator } from "@cfworker/json-schema";
import { INPUT_SCHEMAS, OUTPUT_SCHEMAS } from "./schemas.generated.js";
import { SITE_URL, TOOLS, type ToolDefinition, type ToolName } from "./tools.js";

export const SERVER_VERSION = "1.1.0"; // x-release-please-version
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const INSTRUCTIONS =
  "Simulateurs français de salaire, d'indemnités, d'aides et de revenus freelance (barèmes 2026). " +
  "Résultats indicatifs, en euros. Citez la source renvoyée par chaque outil (page de calculsalairebrutnet.fr).";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  // Sans état : le serveur n'attribue jamais de Mcp-Session-Id, le client n'a donc pas à en envoyer.
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version",
};

const validators = new Map<string, Validator>();
function validatorFor(name: ToolName): Validator {
  let v = validators.get(name);
  if (!v) validators.set(name, (v = new Validator(INPUT_SCHEMAS[name] as never)));
  return v;
}

export const toolList = (Object.keys(TOOLS) as ToolName[]).map((name) => ({
  name,
  title: TOOLS[name].title,
  description: TOOLS[name].description,
  inputSchema: INPUT_SCHEMAS[name],
  outputSchema: OUTPUT_SCHEMAS[name],
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
}));

interface JsonRpcMessage {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

export interface McpOptions {
  /** Appelé à chaque appel d'outil (nom seulement, jamais les données saisies). */
  onToolCall?: (name: string) => void;
}

function callTool(params: Record<string, unknown> | undefined, opts: McpOptions) {
  const name = params?.name as ToolName;
  if (typeof name !== "string" || !Object.hasOwn(TOOLS, name)) return { error: { code: -32602, message: `Outil inconnu : ${String(name)}` } };
  const args = (params?.arguments ?? {}) as Record<string, unknown>;
  opts.onToolCall?.(name);
  const check = validatorFor(name).validate(args);
  const tool = TOOLS[name] as unknown as ToolDefinition<ToolName>;
  const probleme = check.valid
    ? tool.check?.(args as never)
    : check.errors.map((e) => `${e.instanceLocation} ${e.error}`).join(" ; ");
  if (probleme) return toolError(`Paramètres invalides : ${probleme}`);
  try {
    const structured = { ...tool.run(args as never), source: SITE_URL + tool.page };
    return { result: { content: [{ type: "text", text: JSON.stringify(structured) }], structuredContent: structured } };
  } catch {
    // Le message d'une exception du moteur ne regarde pas le client.
    return toolError("Erreur de calcul : vérifiez les paramètres ou utilisez la page du simulateur.");
  }
}

const toolError = (text: string) => ({ result: { content: [{ type: "text", text }], isError: true } });

function dispatch(msg: JsonRpcMessage, opts: McpOptions): { result?: unknown; error?: { code: number; message: string } } {
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params?.protocolVersion as string;
      return {
        result: {
          protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "simulateurs-fr", title: "Simulateurs calculsalairebrutnet.fr", version: SERVER_VERSION, websiteUrl: SITE_URL },
          instructions: INSTRUCTIONS,
        },
      };
    }
    case "ping":
      return { result: {} };
    case "tools/list":
      return { result: { tools: toolList } };
    case "tools/call":
      return callTool(msg.params, opts);
    default:
      return { error: { code: -32601, message: `Méthode inconnue : ${String(msg.method)}` } };
  }
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });

export const PARSE_ERROR = { jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON invalide" } };

/**
 * Répond à un message JSON-RPC déjà décodé (ou à un lot), quel que soit le transport (HTTP, stdio).
 * Renvoie null s'il n'y a rien à répondre (notifications et réponses seules).
 */
export function handleMcpMessage(body: unknown, opts: McpOptions = {}): unknown {
  const messages = (Array.isArray(body) ? body : [body]) as JsonRpcMessage[];
  const replies = messages
    // Notifications (sans id) et réponses du client (result ou error) n'appellent pas de réponse.
    .filter((m) => m && typeof m === "object" && m.id !== undefined && m.id !== null && !("result" in m) && !("error" in m))
    .map((m) => ({
      jsonrpc: "2.0",
      id: m.id,
      ...(typeof m.method === "string" ? dispatch(m, opts) : { error: { code: -32600, message: "Requête invalide : method manquant" } }),
    }));
  if (replies.length === 0) return null;
  return Array.isArray(body) ? replies : replies[0];
}

export async function handleMcpRequest(request: Request, opts: McpOptions = {}): Promise<Response> {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(PARSE_ERROR, 400);
  }
  const reply = handleMcpMessage(body, opts);
  return reply === null ? new Response(null, { status: 202, headers: CORS }) : json(reply);
}
