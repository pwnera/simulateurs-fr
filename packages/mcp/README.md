# @calculsalairebrutnet/mcp

Le serveur [MCP](https://modelcontextprotocol.io) des simulateurs de [calculsalairebrutnet.fr](https://www.calculsalairebrutnet.fr) : 21 outils (salaire brut et net, indemnités, chômage, APL, freelance...) pour Claude, ChatGPT, Cursor et tout client MCP. Barèmes français 2026.

**Rien à installer pour s'en servir** : la version hébergée est gratuite, sans inscription, à l'adresse `https://www.calculsalairebrutnet.fr/mcp` ([mode d'emploi par application](https://www.calculsalairebrutnet.fr/integrer/ia)).

Ce paquet sert à le lancer en local, hors ligne, ou à l'héberger soi-même.

## En local, hors ligne (stdio)

```sh
npx -y @calculsalairebrutnet/mcp
```

Claude Desktop (`claude_desktop_config.json`) et les autres clients MCP locaux :

```json
{ "mcpServers": { "simulateurs-fr": { "command": "npx", "args": ["-y", "@calculsalairebrutnet/mcp"] } } }
```

Ou en conteneur, avec le [`Dockerfile`](https://github.com/pwnera/simulateurs-fr/blob/main/Dockerfile) du dépôt : `docker run -i --rm simulateurs-fr`.

## L'héberger (HTTP)

Transport « Streamable HTTP » sans état : une fonction `Request` vers `Response`, sans session ni dépendance Node.

```sh
npm install @calculsalairebrutnet/mcp
```

```ts
import { handleMcpRequest } from "@calculsalairebrutnet/mcp";

// Cloudflare Workers
export default { fetch: (request: Request) => handleMcpRequest(request) };

// Deno : Deno.serve(handleMcpRequest)
// Bun :  Bun.serve({ fetch: handleMcpRequest })
```

`handleMcpRequest(request, { onToolCall(name) {} })` prévient à chaque appel d'outil, par exemple pour compter les usages.

## Contrat des outils

Chaque outil annonce un `inputSchema` et un `outputSchema` (JSON Schema), générés depuis [`src/contract.ts`](https://github.com/pwnera/simulateurs-fr/blob/main/packages/mcp/src/contract.ts) : chaque champ y est décrit, avec son unité, ses bornes et sa valeur par défaut. Un paramètre inconnu ou hors bornes est refusé. Le résultat (`structuredContent`) ne contient que les champs du contrat et `source`, la page du simulateur à citer : ni paramètres internes des formules du [moteur](https://www.npmjs.com/package/@calculsalairebrutnet/core), ni données de graphique, ni alias de compatibilité.

Code et tests : [github.com/pwnera/simulateurs-fr](https://github.com/pwnera/simulateurs-fr). Licence MIT.
