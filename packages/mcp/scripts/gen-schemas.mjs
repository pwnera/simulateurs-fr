// Génère src/schemas.generated.ts : les schémas JSON d'entrée et de sortie de chaque outil, déduits du contrat (src/contract.ts).
import { writeFileSync } from "node:fs";
import { createGenerator } from "ts-json-schema-generator";

const generator = createGenerator({
  path: new URL("../src/contract.ts", import.meta.url).pathname,
  tsconfig: new URL("../tsconfig.json", import.meta.url).pathname,
  expose: "none",
  topRef: false,
  skipTypeCheck: true,
  additionalProperties: false,
});
const schemas = (type) => generator.createSchema(type).properties;

const inputs = schemas("ToolInputs");
const outputs = schemas("ToolOutputs");
// Le serveur ajoute à chaque résultat la page à citer (handler.ts).
for (const schema of Object.values(outputs)) {
  schema.properties.source = { type: "string", format: "uri", description: "Page du simulateur sur calculsalairebrutnet.fr, à citer." };
  (schema.required ??= []).push("source");
}

const json = (value) => JSON.stringify(value, null, 2);
const out = `// Fichier généré par scripts/gen-schemas.mjs depuis src/contract.ts, ne pas modifier.
type Schemas = Record<string, Record<string, unknown>>;

export const INPUT_SCHEMAS: Schemas = ${json(inputs)};

export const OUTPUT_SCHEMAS: Schemas = ${json(outputs)};
`;
writeFileSync(new URL("../src/schemas.generated.ts", import.meta.url), out);
console.log(`${Object.keys(inputs).length} schémas d'entrée, ${Object.keys(outputs).length} schémas de sortie`);
