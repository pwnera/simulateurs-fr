import {
  allocationChomage,
  autoEntrepreneur,
  brutToNet,
  brutToNetTauxEstime,
  calculHeuresSup,
  comparatifStatuts,
  compareOffres,
  estimerTauxPrelevementSource,
  indemniteConges,
  indemniteLicenciement,
  indemniteRuptureConventionnelle,
  indemnitesKilometriques,
  joursAcquis,
  netToBrut,
  portageSalarial,
  positionSeuils,
  preavis,
  primeActivite,
  retraitePrevoyanceIndependants,
  roundTauxToSliderStep,
  simulationAPL,
  simulerFreelance,
  sjrDepuisSalaire,
  soldeToutCompte,
  tvaFreelance,
  type LicenciementResult,
  type SalaireResult,
} from "@calculsalairebrutnet/core";
import type { ToolInputs, ToolName, ToolOutputs } from "./contract.js";

export type { ToolInputs, ToolName, ToolOutputs } from "./contract.js";

export const SITE_URL = "https://www.calculsalairebrutnet.fr";

export interface ToolDefinition<K extends ToolName> {
  title: string;
  description: string;
  /** Page du simulateur sur calculsalairebrutnet.fr, renvoyée comme source à citer. */
  page: string;
  /** Exigence entre champs que le schéma JSON n'exprime pas : renvoie le problème, sinon undefined. */
  check?: (input: ToolInputs[K]) => string | undefined;
  /** Calcule et ne renvoie que les champs du contrat (contract.ts). */
  run: (input: ToolInputs[K]) => ToolOutputs[K];
}

const r4 = (n: number) => Math.round(n * 10000) / 10000;

/** Au moins un des deux champs est requis (le schéma JSON reste un objet simple, lisible par tous les clients). */
const unDesDeux = (a: string, b: string) => (input: object) =>
  a in input || b in input ? undefined : `indiquez ${a} ou ${b}.`;

/** Taux de prélèvement estimé au barème (1 part), arrondi au pas de 0,5 % comme sur le site. */
const tauxEstime = (netImposableAnnuel: number) =>
  roundTauxToSliderStep(estimerTauxPrelevementSource(netImposableAnnuel, 1, { appliquerAbattement10: true }), 0.5);

function salaire(r: SalaireResult, tauxPrelevementSource: number): ToolOutputs["salaire_brut_en_net"] {
  return {
    brutMensuel: r.brutMensuel,
    brutAnnuel: r.brutAnnuel,
    brutHoraire: r.brutHoraire,
    netMensuel: r.netMensuel,
    netAnnuel: r.netAnnuel,
    netMensuelMoyen: r.netMensuelMoyen,
    netHoraire: r.netHoraire,
    netImposableMensuel: r.netImposableMensuel,
    netImposableAnnuel: r.netImposableAnnuel,
    netSocialMensuel: r.netSocialMensuel,
    netSocialAnnuel: r.netSocialAnnuel,
    tauxPrelevementSource,
    impotMensuel: r.impotMensuel,
    netMensuelApresImpots: r.netMensuelApresImpots,
    netAnnuelApresImpots: r.netAnnuelApresImpots,
    cotisationsMensuelles: r.cotisationsMensuelles,
    reductionHeuresSup: r.reductionHeuresSup,
    lignes: r.lignes.map((l) => ({ label: l.label, base: l.base, taux: l.taux, montant: l.montant, deductible: l.deductible })),
  };
}

/** Partie commune à l'indemnité de licenciement et au minimum de rupture conventionnelle. */
function licenciement(r: LicenciementResult) {
  return {
    base: r.base,
    salaireReference: r.salaireReference,
    anciennete: Math.round(r.anciennete * 100) / 100,
    moisDeSalaire: r.moisDeSalaire,
    tranches: r.tranches.map((t) => ({ label: t.label, montant: t.montant })),
    detail: r.detail,
    notes: r.notes,
  };
}

export const TOOLS: { [K in ToolName]: ToolDefinition<K> } = {
  salaire_brut_en_net: {
    title: "Salaire brut en net",
    description:
      "Convertit un salaire brut mensuel en net avant et après impôt (prélèvement à la source), mensuel, annuel et horaire, avec le détail des cotisations salariales 2026. Statuts : non-cadre, cadre, fonction publique, profession libérale, portage.",
    page: "/outils/salaire-brut-net",
    run: (input) => {
      if (input.tauxPrelevementSource != null) return salaire(brutToNet(input), input.tauxPrelevementSource);
      const r = brutToNetTauxEstime(input);
      return salaire(r, r.tauxPrelevementSource);
    },
  },
  salaire_net_en_brut: {
    title: "Salaire net en brut",
    description:
      "Retrouve le salaire brut mensuel correspondant à un net mensuel avant impôt, avec le même détail que salaire_brut_en_net.",
    page: "/outils/salaire-brut-net",
    run: (input) => {
      const taux = input.tauxPrelevementSource ?? roundTauxToSliderStep(netToBrut(input).tauxPASEstime, 0.5);
      return salaire(netToBrut({ ...input, tauxPrelevementSource: taux }), taux);
    },
  },
  indemnite_licenciement: {
    title: "Indemnité de licenciement",
    description:
      "Calcule l'indemnité légale de licenciement (et conventionnelle pour Syntec ou la Métallurgie) selon le salaire de référence et l'ancienneté.",
    page: "/outils/indemnite-licenciement",
    run: (input) => {
      const r = indemniteLicenciement(input);
      return {
        indemniteEstimee: r.indemniteEstimee,
        indemniteLegale: r.indemniteLegale,
        indemniteConventionnelle: r.indemniteConventionnelle,
        eligible: r.eligible,
        ...licenciement(r),
      };
    },
  },
  rupture_conventionnelle: {
    title: "Rupture conventionnelle",
    description:
      "Calcule l'indemnité minimale de rupture conventionnelle (l'indemnité légale de licenciement, ou conventionnelle si plus favorable) et, si un montant négocié est donné, sa part soumise à cotisations, CSG et impôt.",
    page: "/outils/rupture-conventionnelle",
    run: (input) => {
      const r = indemniteRuptureConventionnelle(input);
      const n = r.negociee;
      return {
        indemniteLegaleMin: r.indemniteLegaleMin,
        ...licenciement(r.licenciement),
        negociee: n && {
          supraLegale: n.supraLegale,
          exonereImpot: n.exonereImpot,
          imposable: n.imposable,
          exonereCotisations: n.exonereCotisations,
          soumisCotisations: n.soumisCotisations,
          csgCrds: n.csgCrds,
          cotisationsEstimees: n.cotisationsEstimees,
          netEstime: n.netEstime,
          differeJours: n.differeJours,
          contributionPatronale: n.contributionPatronale,
          coutEmployeur: n.coutEmployeur,
        },
      };
    },
  },
  allocation_chomage: {
    title: "Allocation chômage (ARE)",
    description:
      "Estime l'allocation chômage (ARE) journalière et mensuelle et la durée d'indemnisation à partir du salaire brut mensuel moyen.",
    page: "/outils/allocation-chomage",
    run: ({ salaireBrutMensuelMoyen, ...rest }) => {
      const r = allocationChomage({ ...rest, salaireJournalierReference: sjrDepuisSalaire(salaireBrutMensuelMoyen) });
      return {
        eligible: r.eligible,
        sjr: r.sjr,
        allocationJournaliere: r.allocationJournaliere,
        allocationMensuelle: r.allocationMensuelle,
        allocationJournaliereNette: r.allocationJournaliereNette,
        allocationMensuelleNette: r.allocationMensuelleNette,
        retenueRetraite: r.retenueRetraite,
        csgCrds: r.csgCrds,
        dureeJours: r.dureeJours,
        dureeMois: r.dureeMaxMois,
        degressive: r.degressive,
        allocationJournaliereDegressive: r.allocationJournaliereDegressive,
        totalBrut: r.totalBrut,
        message: r.message,
        notes: r.notes,
      };
    },
  },
  simulation_apl: {
    title: "Simulation APL",
    description:
      "Estime l'aide personnalisée au logement (APL) selon le loyer, les revenus, la composition du foyer et la zone.",
    page: "/outils/simulation-apl",
    check: unDesDeux("revenusMensuels", "ressourcesAnnuelles"),
    run: (input) => {
      const r = simulationAPL({ ...input, revenusMensuels: input.revenusMensuels ?? 0 });
      return {
        aplEstimee: r.aplEstimee,
        eligible: r.eligible,
        message: r.message,
        loyerRetenu: r.loyerRetenu,
        loyerPlafond: r.loyerPlafond,
        forfaitCharges: r.forfaitCharges,
        ressourcesRetenues: r.ressourcesRetenues,
        participationPersonnelle: r.participationPersonnelle,
        degressivite: r.degressivite,
      };
    },
  },
  heures_supplementaires: {
    title: "Heures supplémentaires",
    description:
      "Calcule la rémunération brute et nette des heures supplémentaires (majorations 25 % et 50 %) et complémentaires (10 %), avec la réduction de cotisations salariales.",
    page: "/outils/heures-supplementaires",
    check: unDesDeux("tauxHoraireBrut", "salaireMensuelBrut"),
    run: (input) => {
      const r = calculHeuresSup(input);
      return {
        tauxHoraireBrut: r.tauxHoraireBrut,
        montantBrut25: r.montantBrut25,
        montantBrut50: r.montantBrut50,
        montantBrut10: r.montantBrut10,
        totalBrut: r.totalBrut,
        reductionSalariale: r.reductionSalariale,
        netEstime: r.netEstime,
      };
    },
  },
  conges_payes_jours_acquis: {
    title: "Congés payés : jours acquis",
    description:
      "Calcule les jours de congés payés acquis sur la période de référence, arrêts maladie compris (règles 2024).",
    page: "/outils/conges-payes",
    run: (input) => {
      const r = joursAcquis(input);
      return { joursTravail: r.joursTravail, joursMaladie: r.joursMaladie, joursAcquis: r.joursAcquis };
    },
  },
  conges_payes_indemnite: {
    title: "Congés payés : indemnité",
    description:
      "Calcule l'indemnité de congés payés en comparant le maintien de salaire et la règle du dixième, et retient la plus favorable.",
    page: "/outils/conges-payes",
    run: (input) => {
      const r = indemniteConges(input);
      return { maintienSalaire: r.maintienSalaire, regleDixieme: r.regleDixieme, indemnite: r.indemnite, methode: r.methode };
    },
  },
  prime_activite: {
    title: "Prime d'activité",
    description: "Estime la prime d'activité mensuelle selon les revenus d'activité et la composition du foyer.",
    page: "/outils/prime-activite",
    run: (input) => {
      const r = primeActivite(input);
      return {
        montantMensuelEstime: r.montantMensuelEstime,
        eligible: r.eligible,
        message: r.message,
        montantForfaitaire: r.montantForfaitaire,
        partRevenus: r.partRevenus,
        bonification: r.bonification,
        ressourcesRetenues: r.ressourcesRetenues,
        forfaitLogement: r.forfaitLogement,
      };
    },
  },
  indemnites_kilometriques: {
    title: "Indemnités kilométriques",
    description:
      "Calcule les indemnités kilométriques selon le barème fiscal (voiture, moto, cyclomoteur), la puissance fiscale et la distance annuelle.",
    page: "/outils/indemnites-kilometriques",
    run: (input) => {
      const r = indemnitesKilometriques(input);
      return {
        montantAnnuelNonImposable: r.montantAnnuelNonImposable,
        montantBase: r.montantBase,
        majorationElectrique: r.majorationElectrique,
        formule: r.formule,
        tranche: r.tranche,
        ...(r.abattement10 != null && {
          abattement10: r.abattement10,
          totalFraisReels: r.totalFraisReels,
          fraisReelsPlusAvantageux: r.fraisReelsPlusAvantageux,
        }),
      };
    },
  },
  preavis: {
    title: "Préavis",
    description:
      "Calcule la durée du préavis (démission, licenciement, départ ou mise à la retraite, rupture de période d'essai) et sa date de fin à partir de la date de notification.",
    page: "/outils/preavis",
    run: (input) => {
      const r = preavis(input);
      return {
        duree: r.duree,
        unite: r.unite,
        dureeLegale: r.dureeLegale,
        origine: r.origine,
        ...(r.dateFin != null && { dateFin: r.dateFin }),
        message: r.message,
        notes: r.notes,
      };
    },
  },
  solde_tout_compte: {
    title: "Solde de tout compte",
    description:
      "Estime le solde de tout compte : salaire du dernier mois, indemnité de congés non pris, préavis, 13e mois, prime de précarité et indemnité de rupture.",
    page: "/outils/solde-tout-compte",
    run: (input) => {
      const r = soldeToutCompte(input);
      return {
        lignes: r.lignes.map((l) => ({ label: l.label, brut: l.brut, net: l.net, ...(l.exoneree != null && { exoneree: l.exoneree }) })),
        totalBrut: r.totalBrut,
        totalNetEstime: r.totalNetEstime,
      };
    },
  },
  compare_offres: {
    title: "Comparateur d'offres",
    description:
      "Compare deux offres d'emploi en net annuel avant impôt, primes et valeur des RTT comprises, et indique la meilleure.",
    page: "/outils/compare-offres",
    run: ({ offreA, offreB }) => {
      const r = compareOffres(offreA, offreB);
      const detail = (d: typeof r.detailA) => ({ netMensuel: d.netMensuel, netPrimes: d.netPrimes, valeurRtt: d.valeurRtt });
      return { netA: r.netA, netB: r.netB, ecart: r.ecart, meilleure: r.meilleure, detailA: detail(r.detailA), detailB: detail(r.detailB) };
    },
  },
  freelance_tjm_ca_net: {
    title: "TJM / CA en net (freelance)",
    description:
      "Convertit un TJM ou un chiffre d'affaires mensuel en revenu net pour un freelance : micro-entreprise, portage salarial, SASU à l'IS, EURL à l'IR ou à l'IS.",
    page: "/freelances/tjm-ca-net",
    check: unDesDeux("caMensuel", "tjm"),
    run: (input) => {
      const r = simulerFreelance(input);
      return {
        caMensuel: r.caMensuel,
        cotisationsMensuelles: r.cotisationsMensuelles,
        impotSocietesMensuel: r.impotSocietesMensuel,
        impotMensuel: r.impotMensuel,
        netAvantImpotMensuel: r.netAvantImpotMensuel,
        netApresImpotMensuel: r.netApresImpotMensuel,
        netApresImpotAnnuel: r.netApresImpotAnnuel,
        lignes: r.lignes.map((l) => ({ label: l.label, montant: l.montant, ...(l.hint != null && { hint: l.hint }) })),
        notes: r.error ? [r.error, ...r.notes] : r.notes,
      };
    },
  },
  auto_entrepreneur: {
    title: "Auto-entrepreneur",
    description:
      "Calcule les cotisations URSSAF, l'impôt (versement libératoire ou barème) et le revenu net d'un auto-entrepreneur à partir de son chiffre d'affaires annuel, ACRE comprise.",
    page: "/freelances/auto-entrepreneur",
    run: (input) => {
      const r = autoEntrepreneur(input);
      return {
        netMensuel: r.netMensuel,
        netAnnuel: r.netAnnuel,
        cotisations: r.cotisations,
        tauxCotisations: r4(r.tauxCotisations),
        cfp: r.cfp,
        revenuImposableAnnuel: r.revenuImposableAnnuel,
        impotMensuel: r.impotMensuel,
        impotAnnuel: r.impotAnnuel,
        netMensuelApresImpots: r.netMensuelApresImpots,
        netAnnuelApresImpots: r.netAnnuelApresImpots,
        plafondAnnuel: r.plafondAnnuel,
        sousPlafond: r.sousPlafond,
        tva: { seuil: r.tva.seuil, seuilMajore: r.tva.seuilMajore, statut: r.tva.statut },
        trimestresRetraite: r.trimestresRetraite,
        caPour4Trimestres: r.caPour4Trimestres,
        message: r.message,
      };
    },
  },
  portage_salarial: {
    title: "Portage salarial",
    description:
      "Calcule le salaire net en portage salarial, avant et après impôt, à partir du chiffre d'affaires ou du TJM, des frais de gestion et des frais professionnels.",
    page: "/freelances/portage-salarial",
    check: unDesDeux("caMensuel", "tjm"),
    run: (input) => {
      const taux = input.tauxPrelevementSource ?? tauxEstime(portageSalarial(input).netImposable * 12);
      const r = portageSalarial({ ...input, tauxPrelevementSource: taux });
      return {
        caMensuel: r.caBrutMensuel,
        fraisGestion: r.fraisGestion,
        fraisRembourses: r.fraisRembourses,
        chargesPatronales: r.chargesPatronales,
        brutMensuel: r.brutMensuel,
        cotisationsSalariales: r.cotisationsSalariales,
        netSalaire: r.netSalaire,
        netMensuel: r.netMensuel,
        netImposable: r.netImposable,
        tauxPrelevementSource: taux,
        impotMensuel: r.impotMensuel,
        netApresImpot: r.netApresImpot,
        sousMinimum: r.sousMinimum,
      };
    },
  },
  comparatif_statuts: {
    title: "Comparatif des statuts",
    description:
      "Compare salarié, micro-entreprise, portage, SASU (salaire ou dividendes) et EURL à l'IR. Mode « ca » : net après impôt obtenu pour un CA mensuel HT. Mode « net » : CA nécessaire pour un net après impôt visé.",
    page: "/freelances/comparatif-statuts",
    run: (input) => {
      const r = comparatifStatuts(input);
      return {
        lignes: r.lignes.map((l) => ({
          id: l.id,
          label: l.label,
          caMensuel: l.caMensuel,
          netAvantImpot: l.netAvantImpot,
          netApresImpot: l.netApresImpot,
          tauxPrelevements: r4(l.tauxPrelevements),
        })),
        meilleur: r.meilleur,
      };
    },
  },
  seuils_micro_entreprise: {
    title: "Seuils et plafonds micro-entreprise",
    description:
      "Situe un chiffre d'affaires par rapport aux plafonds de la micro-entreprise, aux seuils de franchise de TVA 2026 et au chiffre d'affaires qui valide 4 trimestres de retraite.",
    page: "/freelances/seuils-plafonds-micro",
    run: (input) => {
      const r = positionSeuils(input);
      return {
        jauges: r.jauges.map((j) => ({
          label: j.label,
          seuil: j.seuil,
          ...(j.seuilMajore != null && { seuilMajore: j.seuilMajore }),
          valeur: j.valeur,
          statut: j.statut,
          explication: j.explication,
        })),
        margeAvantTVA: r.margeAvantTVA,
        margeAvantPlafond: r.margeAvantPlafond,
      };
    },
  },
  tva_freelance: {
    title: "TVA freelance",
    description:
      "Calcule la TVA à facturer et à reverser, ou indique la franchise en base, selon l'activité et le chiffre d'affaires.",
    page: "/freelances/tva-freelance",
    run: (input) => {
      const r = tvaFreelance(input);
      return {
        franchiseTVA: r.franchiseTVA,
        statut: r.statut,
        seuilFranchise: r.seuilFranchise,
        seuilMajore: r.seuilMajore,
        tvaCollectee: r.tvaCollectee,
        tvaDeductible: r.tvaDeductible,
        tvaAReverser: r.tvaAReverser,
        caTTC: r.caTTC,
        message: r.message,
      };
    },
  },
  retraite_prevoyance_independants: {
    title: "Retraite et prévoyance des indépendants",
    description:
      "Estime les cotisations retraite (base et complémentaire) et prévoyance d'un indépendant, les trimestres validés et l'indemnité journalière maladie selon son revenu annuel.",
    page: "/freelances/retraite-prevoyance-independants",
    run: (input) => {
      const r = retraitePrevoyanceIndependants(input);
      return {
        totalCotisations: r.totalCotisations,
        cotisationRetraiteBase: r.cotisationRetraiteBase,
        cotisationRetraiteComplementaire: r.cotisationRetraiteComplementaire,
        cotisationPrevoyance: r.cotisationPrevoyance,
        repartitionConnue: r.repartitionConnue,
        trimestres: r.trimestres,
        seuil4Trimestres: r.seuil4Trimestres,
        indemniteJournaliere: r.indemniteJournaliere,
        lignes: r.lignes.map((l) => ({ label: l.label, montant: l.montant })),
        message: r.message,
      };
    },
  },
};
