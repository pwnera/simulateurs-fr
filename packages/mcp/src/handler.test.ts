import { Validator } from "@cfworker/json-schema";
import { afterEach, describe, expect, it, vi } from "vitest";
import { handleMcpMessage, handleMcpRequest, toolList } from "./handler.js";
import { TOOLS, type ToolInputs, type ToolName } from "./tools.js";

const rpc = (body: unknown) =>
  handleMcpRequest(new Request("https://x/mcp", { method: "POST", body: JSON.stringify(body) })).then(async (r) => ({
    status: r.status,
    body: r.status === 202 ? null : await r.json(),
  }));

const call = async (name: string, args: unknown) =>
  (await rpc({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } })).body.result;

/** Des appels valides pour chaque outil, branches optionnelles comprises. */
const EXEMPLES: { [K in ToolName]: ToolInputs[K][] } = {
  salaire_brut_en_net: [
    { brutMensuel: 3000, statut: "non-cadre" },
    { brutMensuel: 4200, statut: "cadre", moisPrime: 13, primesAnnuelle: 3000, heuresSupMensuelles: 4, mutuelleMensuelle: 35, tauxPrelevementSource: 7.5 },
    { brutMensuel: 2800, statut: "fonction-publique", tempsTravailPercent: 80 },
    { brutMensuel: 5000, statut: "profession-liberale" },
  ],
  salaire_net_en_brut: [{ netMensuel: 2400, statut: "non-cadre" }, { netMensuel: 3000, statut: "cadre", tauxPrelevementSource: 0 }],
  indemnite_licenciement: [
    { dernierSalaireMensuelBrut: 3200, ancienneteAnnees: 12, ancienneteMois: 4, convention: "syntec", categorie: "cadre" },
    { dernierSalaireMensuelBrut: 2500, ancienneteAnnees: 0, ancienneteMois: 5 },
  ],
  rupture_conventionnelle: [
    { dernierSalaireMensuelBrut: 3200, ancienneteAnnees: 6, indemniteNegociee: 15000 },
    { dernierSalaireMensuelBrut: 2500, ancienneteAnnees: 2, convention: "metallurgie" },
  ],
  allocation_chomage: [
    { salaireBrutMensuelMoyen: 4000, ruptureConventionnelle: true },
    { salaireBrutMensuelMoyen: 2000, trancheAge: "57-plus", moisTravailles: 4 },
  ],
  simulation_apl: [
    { loyerMensuel: 600, revenusMensuels: 1100, zone: "1", nbEnfants: 1 },
    { loyerMensuel: 450, ressourcesAnnuelles: 9000, etudiant: true, boursier: true, colocation: true },
  ],
  heures_supplementaires: [
    { salaireMensuelBrut: 2500, heuresContratHebdo: 39, heuresSup25: 8, heuresSup50: 2 },
    { tauxHoraireBrut: 15, heuresSup25: 0, heuresSup50: 0, heuresComp10: 3, reductionSalariale: false },
  ],
  conges_payes_jours_acquis: [{ decompte: "ouvrables", moisTravailles: 9, moisMaladie: 3 }],
  conges_payes_indemnite: [{ decompte: "ouvres", jours: 10, joursAcquisPeriode: 25, salaireBrutMensuel: 2800, remunerationReference: 36000 }],
  prime_activite: [
    { revenusMensuels: 1300, nbEnfants: 1, logement: "locataire-aide", aideLogement: 200 },
    { revenusMensuels: 1500, couple: true, revenusConjoint: 900, logement: "proprietaire" },
  ],
  indemnites_kilometriques: [
    { puissanceFiscale: 5, distanceAnnuelle: 12000, electrique: true, salairesNetsImposables: 30000, autresFraisReels: 500 },
    { puissanceFiscale: 9, distanceAnnuelle: 25000 },
    { puissanceFiscale: 0, distanceAnnuelle: 2000, typeVehicule: "cyclomoteur" },
  ],
  preavis: [
    { type: "licenciement", ancienneteAnnees: 3, cadre: true, travailleurHandicape: true, dateNotification: "2026-03-15" },
    { type: "demission", ancienneteAnnees: 1, cadre: true },
    { type: "essai-salarie", ancienneteAnnees: 0, presenceJours: 20 },
  ],
  solde_tout_compte: [
    { salaireBrutMensuel: 2500, joursTravaillesDansLeMois: 10, joursOuvresMois: 21, joursCongesNonPris: 8, moisPourTreizieme: 6, indemniteRupture: 3000, preavisNonEffectueMois: 1 },
    { salaireBrutMensuel: 2000, joursTravaillesDansLeMois: 21, joursOuvresMois: 21, joursCongesNonPris: 5, remunerationTotaleCDD: 12000 },
  ],
  compare_offres: [
    { offreA: { brutMensuel: 3200, statut: "cadre", rttJours: 10 }, offreB: { brutMensuel: 3000, statut: "cadre", primesAnnuelle: 5000 } },
  ],
  freelance_tjm_ca_net: [
    { statut: "micro", tjm: 400, activiteMicro: "services_bnc" },
    { statut: "portage", caMensuel: 9000, fraisPortagePercent: 6 },
    { statut: "sasu_is", tjm: 550, joursParMois: 18, partRemuneration: 60 },
    { statut: "eurl_ir", caMensuel: 7000, professionTNS: "liberal" },
    { statut: "eurl_is", caMensuel: 8000, partRemuneration: 50, capitalSocial: 5000 },
    { statut: "sasu_is", caMensuel: 1000, chargesMensuelles: 2000 },
  ],
  auto_entrepreneur: [
    { caAnnuel: 50000, activite: "services_bnc", acre: "25" },
    { caAnnuel: 120000, activite: "vente", artisan: true, versementLiberatoire: true },
  ],
  portage_salarial: [{ tjm: 500, joursTravaillesParMois: 18, fraisProfessionnels: 300 }, { caMensuel: 3000 }],
  comparatif_statuts: [
    { revenuMensuelSouhaite: 8000, mode: "ca", chargesMensuelles: 300 },
    { revenuMensuelSouhaite: 4000, mode: "net" },
  ],
  seuils_micro_entreprise: [
    { activite: "mixte", caAnnuel: 90000, caServicesMixte: 40000 },
    { activite: "services_bic", caAnnuel: 85000, depassementAnneePrecedente: true },
  ],
  tva_freelance: [
    { caHTAnnuel: 40000, activite: "prestations", depensesTTC: 6000 },
    { caHTAnnuel: 20000, activite: "specifique", optionTVA: true, tauxTVA: 0.1 },
  ],
  retraite_prevoyance_independants: [
    { revenusAnnuels: 45000, regime: "reel", profession: "liberal" },
    { revenusAnnuels: 30000, regime: "micro", activiteMicro: "services_bnc" },
  ],
};

/** Chemins des propriétés sans description, à toute profondeur. */
function sansDescription(schema: Record<string, any>, chemin = ""): string[] {
  const manquants: string[] = [];
  for (const [nom, sous] of Object.entries<Record<string, any>>(schema.properties ?? {})) {
    if (!sous.description) manquants.push(chemin + nom);
    manquants.push(...sansDescription(sous, `${chemin}${nom}.`));
  }
  if (schema.items) manquants.push(...sansDescription(schema.items, `${chemin}[].`));
  for (const variante of schema.anyOf ?? []) manquants.push(...sansDescription(variante, chemin));
  return manquants;
}

afterEach(() => vi.restoreAllMocks());

describe("handleMcpRequest", () => {
  it("initialise et renvoie la version demandée", async () => {
    const { body } = await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } });
    expect(body.result.protocolVersion).toBe("2025-06-18");
    expect(body.result.capabilities.tools).toBeDefined();
  });

  it("accepte les notifications et les réponses du client sans répondre", async () => {
    expect((await rpc({ jsonrpc: "2.0", method: "notifications/initialized" })).status).toBe(202);
    expect((await rpc({ jsonrpc: "2.0", id: 9, result: {} })).status).toBe(202);
  });

  it("liste 21 outils, chacun avec un schéma d'entrée et un schéma de sortie", async () => {
    const { body } = await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    expect(body.result.tools).toHaveLength(21);
    for (const t of body.result.tools) {
      expect(t.inputSchema.type).toBe("object");
      expect(t.outputSchema.type).toBe("object");
      expect(t.outputSchema.required).toContain("source");
    }
  });

  it("décrit chaque champ d'entrée et de sortie", () => {
    for (const t of toolList) {
      expect(sansDescription(t.inputSchema), `${t.name} (entrée)`).toEqual([]);
      expect(sansDescription(t.outputSchema), `${t.name} (sortie)`).toEqual([]);
    }
  });

  it("couvre chaque outil dans les exemples", () => {
    expect(Object.keys(EXEMPLES).sort()).toEqual(Object.keys(TOOLS).sort());
  });

  for (const [name, exemples] of Object.entries(EXEMPLES)) {
    it(`${name} : résultat conforme à son outputSchema, sans champ de plus`, async () => {
      const outil = toolList.find((t) => t.name === name)!;
      const validator = new Validator(outil.outputSchema as never, "2019-09", false);
      for (const args of exemples) {
        const result = await call(name, args);
        expect(result.isError, JSON.stringify(result.content)).toBeUndefined();
        const check = validator.validate(result.structuredContent);
        expect(check.errors.map((e) => `${e.instanceLocation} ${e.error}`), JSON.stringify(args)).toEqual([]);
        expect(JSON.parse(result.content[0].text)).toEqual(result.structuredContent);
      }
    });
  }

  it("calcule un salaire brut en net avec la source et l'impôt au taux estimé", async () => {
    const s = (await call("salaire_brut_en_net", { brutMensuel: 3000, statut: "non-cadre" })).structuredContent;
    expect(s.netMensuel).toBeGreaterThan(2000);
    expect(s.netMensuel).toBeLessThan(3000);
    expect(s.tauxPrelevementSource).toBeGreaterThan(0);
    expect(s.impotMensuel).toBeGreaterThan(0);
    expect(s.netMensuelApresImpots).toBeLessThan(s.netMensuel);
    expect(s.source).toBe("https://www.calculsalairebrutnet.fr/outils/salaire-brut-net");
  });

  it("garde le taux de prélèvement fourni, même nul", async () => {
    const s = (await call("salaire_net_en_brut", { netMensuel: 2400, statut: "cadre", tauxPrelevementSource: 0 })).structuredContent;
    expect(s.tauxPrelevementSource).toBe(0);
    expect(s.impotMensuel).toBe(0);
    expect(s.netMensuel).toBeCloseTo(2400, 0);
  });

  it("estime l'impôt du portage salarial quand le taux n'est pas fourni", async () => {
    const s = (await call("portage_salarial", { caMensuel: 9000 })).structuredContent;
    expect(s.tauxPrelevementSource).toBeGreaterThan(0);
    expect(s.netApresImpot).toBeLessThan(s.netMensuel);
  });

  it("calcule l'ARE depuis le salaire brut moyen", async () => {
    const r = await call("allocation_chomage", { salaireBrutMensuelMoyen: 2500 });
    expect(r.isError).toBeUndefined();
    expect(r.structuredContent.dureeMois).toBeGreaterThan(0);
  });

  it("renvoie une erreur d'outil sur paramètres invalides", async () => {
    const r = await call("salaire_brut_en_net", { brutMensuel: "beaucoup", statut: "pdg" });
    expect(r.isError).toBe(true);
    expect(r.content[0].text).toMatch(/^Paramètres invalides/);
  });

  it("refuse les champs retirés du contrat", async () => {
    expect((await call("indemnite_licenciement", { dernierSalaireMensuelBrut: 3000, ancienneteAnnees: 5, anneeBarèmes: "2026" })).isError).toBe(true);
    expect((await call("allocation_chomage", { salaireBrutMensuelMoyen: 2500, ageMoins55: true })).isError).toBe(true);
    expect((await call("auto_entrepreneur", { caAnnuel: 30000, activite: "vente", beneficiaireAcre: true })).isError).toBe(true);
  });

  it("refuse les valeurs hors bornes et les dates mal formées", async () => {
    expect((await call("salaire_brut_en_net", { brutMensuel: -1, statut: "cadre" })).isError).toBe(true);
    expect((await call("salaire_brut_en_net", { brutMensuel: 3000, statut: "cadre", tauxPrelevementSource: 80 })).isError).toBe(true);
    expect((await call("preavis", { type: "demission", ancienneteAnnees: 2, dateNotification: "15/03/2026" })).isError).toBe(true);
  });

  it("exige l'un des deux champs quand le schéma ne peut pas le dire", async () => {
    const r = await call("heures_supplementaires", { heuresSup25: 4, heuresSup50: 0 });
    expect(r.isError).toBe(true);
    expect(r.content[0].text).toContain("tauxHoraireBrut ou salaireMensuelBrut");
    expect((await call("freelance_tjm_ca_net", { statut: "micro" })).isError).toBe(true);
    expect((await call("portage_salarial", {})).isError).toBe(true);
    expect((await call("simulation_apl", { loyerMensuel: 500 })).isError).toBe(true);
  });

  it("ne renvoie pas le message interne d'une erreur du moteur", async () => {
    vi.spyOn(TOOLS.preavis, "run").mockImplementation(() => {
      throw new Error("détail interne");
    });
    const r = await call("preavis", { type: "demission", ancienneteAnnees: 2 });
    expect(r.isError).toBe(true);
    expect(r.content[0].text).not.toContain("détail interne");
  });

  it("rejette un outil inconnu, une méthode inconnue, une requête sans méthode, un GET et du JSON invalide", async () => {
    expect((await rpc({ jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "__proto__" } })).body.error.code).toBe(-32602);
    expect((await rpc({ jsonrpc: "2.0", id: 7, method: "resources/list" })).body.error.code).toBe(-32601);
    expect((await rpc({ jsonrpc: "2.0", id: 8 })).body.error.code).toBe(-32600);
    expect((await handleMcpRequest(new Request("https://x/mcp"))).status).toBe(405);
    expect((await handleMcpRequest(new Request("https://x/mcp", { method: "POST", body: "{" }))).status).toBe(400);
  });
});

describe("handleMcpMessage (stdio)", () => {
  it("répond comme le transport HTTP, et rien aux notifications", () => {
    const reply = handleMcpMessage({ jsonrpc: "2.0", id: 7, method: "tools/list" }) as { id: number; result: { tools: unknown[] } };
    expect(reply.id).toBe(7);
    expect(reply.result.tools).toHaveLength(21);
    expect(handleMcpMessage({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();
  });
});
