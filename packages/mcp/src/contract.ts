/**
 * Contrat public des outils MCP : ce que chaque outil accepte et renvoie, rien de plus.
 *
 * Les schémas JSON annoncés aux clients (inputSchema, outputSchema) sont générés depuis ces types
 * (scripts/gen-schemas.mjs). Le moteur calcule davantage (paramètres de formule, données de graphique,
 * alias de compatibilité de l'ancienne API, échos des paramètres) : tools.ts ne recopie que les champs
 * déclarés ici, si bien qu'un champ ajouté au moteur ne sort pas sans passer par ce fichier.
 *
 * Unités : montants en euros ; « % » pour un pourcentage (20 = 20 %) ; « fraction » pour un taux entre 0 et 1.
 */
import type {
  AcreOption,
  ActiviteMicro,
  ActiviteTVA,
  CategorieConvention,
  ConventionLicenciement,
  Decompte,
  LogementPA,
  PreavisType,
  PreavisUnite,
  ProfessionTNS,
  StatutCompare,
  StatutFreelance,
  StatutSalarie,
  TrancheAgeARE,
  TypeVehicule,
  ZoneAPL,
} from "@calculsalairebrutnet/core";

// ---------------------------------------------------------------------------------------------------
// Entrées
// ---------------------------------------------------------------------------------------------------

export interface SalaireBrutEnNetInput {
  /**
   * Salaire brut mensuel d'un temps plein, en euros, hors primes et heures sup. Pour un temps partiel,
   * donnez le brut du temps plein et la quotité dans tempsTravailPercent.
   * @minimum 0
   */
  brutMensuel: number;
  /** Statut : non-cadre, cadre, fonction-publique (titulaire), profession-liberale (cotisations d'indépendant) ou portage (salarié porté). */
  statut: StatutSalarie;
  /**
   * Temps de travail, en % d'un temps plein.
   * @minimum 1
   * @maximum 100
   * @default 100
   */
  tempsTravailPercent?: number;
  /**
   * Mois de salaire versés dans l'année (13 avec un 13e mois).
   * @minimum 12
   * @maximum 16
   * @default 12
   */
  moisPrime?: number;
  /**
   * Taux de prélèvement à la source, en %. Sans ce champ, il est estimé au barème (1 part) et renvoyé dans tauxPrelevementSource.
   * @minimum 0
   * @maximum 45
   */
  tauxPrelevementSource?: number;
  /**
   * Primes et bonus bruts de l'année, en euros, en plus des mois de salaire.
   * @minimum 0
   * @default 0
   */
  primesAnnuelle?: number;
  /**
   * Heures supplémentaires moyennes par mois, majorées de 25 %.
   * @minimum 0
   * @default 0
   */
  heuresSupMensuelles?: number;
  /**
   * Part salariale de la mutuelle obligatoire, en euros par mois.
   * @minimum 0
   * @default 0
   */
  mutuelleMensuelle?: number;
}

export interface SalaireNetEnBrutInput {
  /**
   * Salaire net mensuel avant impôt visé, en euros, tel que perçu (temps partiel compris).
   * @minimum 0
   */
  netMensuel: number;
  /** Statut : non-cadre, cadre, fonction-publique (titulaire), profession-liberale (cotisations d'indépendant) ou portage (salarié porté). */
  statut: StatutSalarie;
  /**
   * Temps de travail, en % d'un temps plein.
   * @minimum 1
   * @maximum 100
   * @default 100
   */
  tempsTravailPercent?: number;
  /**
   * Mois de salaire versés dans l'année (13 avec un 13e mois).
   * @minimum 12
   * @maximum 16
   * @default 12
   */
  moisPrime?: number;
  /**
   * Taux de prélèvement à la source, en %. Sans ce champ, il est estimé au barème (1 part) et renvoyé dans tauxPrelevementSource.
   * @minimum 0
   * @maximum 45
   */
  tauxPrelevementSource?: number;
  /**
   * Part salariale de la mutuelle obligatoire, en euros par mois.
   * @minimum 0
   * @default 0
   */
  mutuelleMensuelle?: number;
}

export interface IndemniteLicenciementInput {
  /**
   * Salaire de référence brut mensuel, en euros : moyenne des 12 derniers mois, primes annuelles proratisées.
   * @minimum 0
   */
  dernierSalaireMensuelBrut: number;
  /**
   * Moyenne brute des 3 derniers mois, en euros, primes proratisées. Retenue si elle est plus favorable.
   * @minimum 0
   */
  moyenne3DerniersMois?: number;
  /**
   * Ancienneté, en années complètes.
   * @minimum 0
   */
  ancienneteAnnees: number;
  /**
   * Mois d'ancienneté en plus des années complètes.
   * @minimum 0
   * @default 0
   */
  ancienneteMois?: number;
  /**
   * Convention collective : syntec, metallurgie, autre (non modélisée : indemnité légale) ou aucune.
   * @default "aucune"
   */
  convention?: ConventionLicenciement;
  /**
   * Catégorie pour la convention : cadre (Syntec : ingénieurs et cadres ; Métallurgie : groupes F à I) ou non-cadre.
   * @default "non-cadre"
   */
  categorie?: CategorieConvention;
  /**
   * Licenciement pour faute grave ou lourde : pas d'indemnité.
   * @default false
   */
  fauteGrave?: boolean;
}

export interface RuptureConventionnelleInput {
  /**
   * Salaire de référence brut mensuel, en euros : moyenne des 12 derniers mois, primes annuelles proratisées.
   * @minimum 0
   */
  dernierSalaireMensuelBrut: number;
  /**
   * Moyenne brute des 3 derniers mois, en euros, primes proratisées. Retenue si elle est plus favorable.
   * @minimum 0
   */
  moyenne3DerniersMois?: number;
  /**
   * Ancienneté, en années complètes.
   * @minimum 0
   */
  ancienneteAnnees: number;
  /**
   * Mois d'ancienneté en plus des années complètes.
   * @minimum 0
   * @default 0
   */
  ancienneteMois?: number;
  /**
   * Convention collective : syntec, metallurgie, autre (non modélisée : indemnité légale) ou aucune.
   * @default "aucune"
   */
  convention?: ConventionLicenciement;
  /**
   * Catégorie pour la convention : cadre (Syntec : ingénieurs et cadres ; Métallurgie : groupes F à I) ou non-cadre.
   * @default "non-cadre"
   */
  categorie?: CategorieConvention;
  /**
   * Indemnité brute négociée, en euros. Donne son régime social et fiscal dans negociee.
   * @minimum 0
   */
  indemniteNegociee?: number;
  /**
   * Rémunération brute de l'année civile précédente, en euros (plafond d'exonération). Défaut : salaire de référence × 12.
   * @minimum 0
   */
  remunerationAnnuelleN1?: number;
  /**
   * Taux de cotisations salariales, CSG et CRDS comprises (fraction), pour estimer le net de l'indemnité négociée.
   * @minimum 0
   * @maximum 1
   * @default 0.22
   */
  tauxCotisations?: number;
}

export interface AllocationChomageInput {
  /**
   * Salaire brut mensuel moyen sur la période de référence, en euros, primes comprises.
   * @minimum 0
   */
  salaireBrutMensuelMoyen: number;
  /**
   * Âge à la fin du contrat : moins-55, 55-56 ou 57-plus. Fixe la période de référence et la durée maximale.
   * @default "moins-55"
   */
  trancheAge?: TrancheAgeARE;
  /**
   * Mois travaillés sur la période de référence (24 derniers mois, 36 à partir de 55 ans) ; il en faut 6. Défaut : toute la période.
   * @minimum 0
   * @maximum 36
   */
  moisTravailles?: number;
  /**
   * Fin de contrat par rupture conventionnelle : durée maximale réduite (fin de contrat depuis le 1er septembre 2026).
   * @default false
   */
  ruptureConventionnelle?: boolean;
}

export interface SimulationAplInput {
  /**
   * Loyer mensuel hors charges, en euros.
   * @minimum 0
   */
  loyerMensuel: number;
  /**
   * Revenus nets mensuels du foyer (salaires, chômage...), en euros, convertis en ressources annuelles. Requis sauf si ressourcesAnnuelles est donné.
   * @minimum 0
   */
  revenusMensuels?: number;
  /**
   * Ressources annuelles du foyer au sens de la CAF (net imposable après abattement), en euros. Prioritaire sur revenusMensuels.
   * @minimum 0
   */
  ressourcesAnnuelles?: number;
  /**
   * Vit en couple.
   * @default false
   */
  couple?: boolean;
  /**
   * Nombre de personnes à charge.
   * @minimum 0
   * @default 0
   */
  nbEnfants?: number;
  /**
   * Zone de loyer : 1 (agglomération parisienne), 2 (grandes agglomérations, reste de l'Île-de-France) ou 3 (reste du territoire).
   * @default "2"
   */
  zone?: ZoneAPL;
  /**
   * Logement en colocation.
   * @default false
   */
  colocation?: boolean;
  /**
   * Demandeur étudiant : ressources forfaitaires minimales.
   * @default false
   */
  etudiant?: boolean;
  /**
   * Étudiant boursier : forfait de ressources minoré.
   * @default false
   */
  boursier?: boolean;
}

export interface HeuresSupplementairesInput {
  /**
   * Taux horaire brut, en euros. Requis sauf si salaireMensuelBrut est donné ; prioritaire s'il l'est aussi.
   * @minimum 0
   */
  tauxHoraireBrut?: number;
  /**
   * Salaire brut mensuel, en euros, dont on déduit le taux horaire avec heuresContratHebdo.
   * @minimum 0
   */
  salaireMensuelBrut?: number;
  /**
   * Durée hebdomadaire du contrat, en heures, pour passer de salaireMensuelBrut au taux horaire (au-delà de 35 h, heures sup déjà payées).
   * @minimum 1
   * @maximum 48
   * @default 35
   */
  heuresContratHebdo?: number;
  /**
   * Heures payées au premier taux de majoration (de la 36e à la 43e heure de la semaine), sur la période voulue.
   * @minimum 0
   */
  heuresSup25: number;
  /**
   * Heures payées au second taux de majoration (au-delà de la 43e heure), sur la même période.
   * @minimum 0
   */
  heuresSup50: number;
  /**
   * Heures complémentaires d'un temps partiel majorées de 10 %, sur la même période.
   * @minimum 0
   * @default 0
   */
  heuresComp10?: number;
  /**
   * Premier taux de majoration (fraction), si un accord le fixe (10 % au moins).
   * @minimum 0.1
   * @maximum 1
   * @default 0.25
   */
  tauxMajoration1?: number;
  /**
   * Second taux de majoration (fraction), si un accord le fixe (10 % au moins).
   * @minimum 0.1
   * @maximum 1
   * @default 0.5
   */
  tauxMajoration2?: number;
  /**
   * Taux de cotisations salariales (fraction) pour estimer le net, avant la réduction sur les heures sup.
   * @minimum 0
   * @maximum 1
   * @default 0.22
   */
  tauxChargesNet?: number;
  /**
   * Appliquer la réduction de cotisations salariales sur les heures sup (11,31 % au plus).
   * @default true
   */
  reductionSalariale?: boolean;
}

export interface CongesJoursAcquisInput {
  /** Décompte : ouvrables (6 jours par semaine, 30 jours par an) ou ouvres (5 jours par semaine, 25 jours par an). */
  decompte: Decompte;
  /**
   * Mois de travail effectif ou assimilé (congés, accident du travail, maternité...) sur la période de référence.
   * @minimum 0
   * @maximum 12
   */
  moisTravailles: number;
  /**
   * Mois d'arrêt maladie non professionnelle sur la période (2 jours ouvrables par mois, 24 au plus).
   * @minimum 0
   * @maximum 12
   * @default 0
   */
  moisMaladie?: number;
}

export interface CongesIndemniteInput {
  /** Décompte : ouvrables (6 jours par semaine, 30 jours par an) ou ouvres (5 jours par semaine, 25 jours par an). */
  decompte: Decompte;
  /**
   * Jours de congés à indemniser (pris ou non pris).
   * @minimum 0
   */
  jours: number;
  /**
   * Jours acquis sur la période de référence, base de la règle du dixième (30 ouvrables ou 25 ouvrés pour une année complète).
   * @minimum 0
   */
  joursAcquisPeriode: number;
  /**
   * Salaire brut mensuel habituel, en euros (maintien de salaire).
   * @minimum 0
   */
  salaireBrutMensuel: number;
  /**
   * Rémunération brute de la période de référence, en euros (règle du dixième). Défaut : salaireBrutMensuel × 12.
   * @minimum 0
   */
  remunerationReference?: number;
}

export interface PrimeActiviteInput {
  /**
   * Revenus professionnels nets mensuels du demandeur, en euros.
   * @minimum 0
   */
  revenusMensuels: number;
  /**
   * Vit en couple.
   * @default false
   */
  couple?: boolean;
  /**
   * Revenus professionnels nets mensuels du conjoint, en euros (couple seulement).
   * @minimum 0
   * @default 0
   */
  revenusConjoint?: number;
  /**
   * Nombre d'enfants à charge.
   * @minimum 0
   * @default 0
   */
  nbEnfants?: number;
  /**
   * Autres ressources mensuelles du foyer (chômage, pensions, allocations familiales...), en euros.
   * @minimum 0
   * @default 0
   */
  autresRessources?: number;
  /**
   * Logement : locataire-aide (perçoit une aide au logement), locataire-sans-aide, proprietaire ou heberge (à titre gratuit). Fixe le forfait logement.
   * @default "locataire-sans-aide"
   */
  logement?: LogementPA;
  /**
   * Aide au logement perçue, en euros par mois (logement locataire-aide) : le forfait retenu est le plus petit de cette aide et du forfait.
   * @minimum 0
   */
  aideLogement?: number;
}

export interface IndemnitesKilometriquesInput {
  /**
   * Puissance fiscale, en chevaux fiscaux (CV). Sans effet pour un cyclomoteur (indiquez 0).
   * @minimum 0
   */
  puissanceFiscale: number;
  /**
   * Distance parcourue à titre professionnel dans l'année, en km.
   * @minimum 0
   */
  distanceAnnuelle: number;
  /**
   * Véhicule : voiture, moto ou cyclomoteur.
   * @default "voiture"
   */
  typeVehicule?: TypeVehicule;
  /**
   * Véhicule 100 % électrique : barème majoré de 20 %.
   * @default false
   */
  electrique?: boolean;
  /**
   * Salaires nets imposables de l'année, en euros, pour comparer les frais réels à l'abattement de 10 %.
   * @minimum 0
   */
  salairesNetsImposables?: number;
  /**
   * Autres frais réels déductibles de l'année (repas, formation...), en euros, ajoutés à la comparaison.
   * @minimum 0
   * @default 0
   */
  autresFraisReels?: number;
}

export interface PreavisInput {
  /**
   * Situation : demission, licenciement, depart-retraite (à l'initiative du salarié), mise-retraite (par l'employeur),
   * essai-employeur ou essai-salarie (rupture de la période d'essai par l'un ou l'autre).
   */
  type: PreavisType;
  /**
   * Ancienneté, en années complètes.
   * @minimum 0
   */
  ancienneteAnnees: number;
  /**
   * Mois d'ancienneté en plus des années complètes.
   * @minimum 0
   * @default 0
   */
  ancienneteMois?: number;
  /**
   * Salarié cadre (durée d'usage pour une démission).
   * @default false
   */
  cadre?: boolean;
  /**
   * Licenciement pour faute grave ou lourde : pas de préavis.
   * @default false
   */
  fauteGrave?: boolean;
  /**
   * Bénéficiaire de l'obligation d'emploi des travailleurs handicapés : préavis doublé, 3 mois au plus.
   * @default false
   */
  travailleurHandicape?: boolean;
  /**
   * Durée prévue par la convention collective ou le contrat, en mois, retenue si elle est plus favorable.
   * @minimum 0
   */
  dureeConventionnelleMois?: number;
  /**
   * Rupture de période d'essai : jours calendaires de présence dans l'entreprise. Défaut : déduit de l'ancienneté.
   * @minimum 0
   */
  presenceJours?: number;
  /**
   * Date de notification, point de départ du préavis (AAAA-MM-JJ). Donne la date de fin estimée.
   * @format date
   */
  dateNotification?: string;
}

export interface SoldeToutCompteInput {
  /**
   * Salaire brut mensuel, en euros.
   * @minimum 0
   */
  salaireBrutMensuel: number;
  /**
   * Jours ouvrés travaillés dans le mois du départ.
   * @minimum 0
   */
  joursTravaillesDansLeMois: number;
  /**
   * Jours ouvrés du mois du départ (souvent 20 à 23).
   * @minimum 1
   * @maximum 31
   */
  joursOuvresMois: number;
  /**
   * Jours de congés acquis et non pris, dans le décompte de decompteConges.
   * @minimum 0
   */
  joursCongesNonPris: number;
  /**
   * Décompte des congés : ouvres (5 jours par semaine) ou ouvrables (6 jours par semaine).
   * @default "ouvres"
   */
  decompteConges?: Decompte;
  /**
   * Jours acquis sur la période de référence (règle du dixième). Défaut : 25 ouvrés ou 30 ouvrables ; en CDD, les jours non pris.
   * @minimum 0
   */
  joursAcquisPeriode?: number;
  /**
   * Rémunération brute de la période de référence des congés, en euros (règle du dixième). Défaut : salaire × 12 ; en CDD, rémunération totale et prime de précarité.
   * @minimum 0
   */
  remunerationReferenceConges?: number;
  /**
   * Mois de préavis non effectués à la demande de l'employeur (indemnité compensatrice).
   * @minimum 0
   * @default 0
   */
  preavisNonEffectueMois?: number;
  /**
   * Mois travaillés dans l'année en cours, pour un 13e mois au prorata (0 : pas de 13e mois).
   * @minimum 0
   * @maximum 12
   * @default 0
   */
  moisPourTreizieme?: number;
  /**
   * CDD : rémunération brute totale versée pendant le contrat, en euros (prime de précarité de 10 %).
   * @minimum 0
   */
  remunerationTotaleCDD?: number;
  /**
   * Indemnité de rupture brute (licenciement, rupture conventionnelle), en euros, comptée sans cotisations.
   * @minimum 0
   */
  indemniteRupture?: number;
  /**
   * Taux de cotisations salariales (fraction) pour estimer les montants nets.
   * @minimum 0
   * @maximum 1
   * @default 0.22
   */
  tauxCotisations?: number;
}

export interface OffreEmploi {
  /**
   * Salaire brut mensuel, en euros.
   * @minimum 0
   */
  brutMensuel: number;
  /** Statut : non-cadre ou cadre. */
  statut: "non-cadre" | "cadre";
  /**
   * Primes et bonus bruts de l'année, en euros.
   * @minimum 0
   * @default 0
   */
  primesAnnuelle?: number;
  /**
   * Jours de RTT par an, valorisés au salaire net journalier.
   * @minimum 0
   * @default 0
   */
  rttJours?: number;
}

export interface CompareOffresInput {
  /** Offre A. */
  offreA: OffreEmploi;
  /** Offre B. */
  offreB: OffreEmploi;
}

export interface FreelanceTjmCaNetInput {
  /** Statut : micro (micro-entreprise), portage, sasu_is (SASU à l'IS), eurl_ir (EURL à l'IR) ou eurl_is (EURL à l'IS). */
  statut: StatutFreelance;
  /**
   * Chiffre d'affaires mensuel HT, en euros. Requis sauf si tjm est donné ; prioritaire s'il l'est aussi.
   * @minimum 0
   */
  caMensuel?: number;
  /**
   * Taux journalier moyen HT, en euros : chiffre d'affaires = tjm × joursParMois.
   * @minimum 0
   */
  tjm?: number;
  /**
   * Jours facturés par mois, avec tjm.
   * @minimum 0
   * @maximum 31
   * @default 18
   */
  joursParMois?: number;
  /**
   * Charges professionnelles mensuelles, en euros : déduites en société, remboursées en portage, payées sur le net en micro.
   * @minimum 0
   * @default 0
   */
  chargesMensuelles?: number;
  /**
   * Micro : activité (vente, services_bic, services_bnc ou liberale_cipav).
   * @default "services_bnc"
   */
  activiteMicro?: ActiviteMicro;
  /**
   * Portage : frais de gestion, en % du chiffre d'affaires.
   * @minimum 0
   * @maximum 100
   * @default 7
   */
  fraisPortagePercent?: number;
  /**
   * SASU et EURL à l'IS : part du résultat versée en rémunération, en % ; le reste en dividendes.
   * @minimum 0
   * @maximum 100
   * @default 100
   */
  partRemuneration?: number;
  /**
   * EURL à l'IS : capital social, en euros (les dividendes au-delà de 10 % du capital supportent les cotisations TNS).
   * @minimum 0
   * @default 1000
   */
  capitalSocial?: number;
  /**
   * EURL : profession du gérant (artisan, commercant, liberal ou liberal-cipav).
   * @default "liberal"
   */
  professionTNS?: ProfessionTNS;
  /**
   * Taux de prélèvement à la source, en %. Défaut : impôt au barème (1 part).
   * @minimum 0
   * @maximum 45
   */
  tauxPrelevementSource?: number;
}

export interface AutoEntrepreneurInput {
  /**
   * Chiffre d'affaires annuel encaissé HT, en euros.
   * @minimum 0
   */
  caAnnuel: number;
  /**
   * Activité : vente (marchandises, hébergement), services_bic (prestations commerciales ou artisanales),
   * services_bnc (prestations libérales, Urssaf) ou liberale_cipav (professions libérales de la Cipav).
   */
  activite: ActiviteMicro;
  /**
   * ACRE : non, 50 (création avant le 1er juillet 2026, cotisations réduites de moitié) ou 25 (création depuis, réduites de 25 %).
   * @default "non"
   */
  acre?: AcreOption;
  /**
   * Artisan inscrit au répertoire des métiers : formation professionnelle à 0,3 % au lieu de 0,1 %.
   * @default false
   */
  artisan?: boolean;
  /**
   * Option pour le versement libératoire de l'impôt.
   * @default false
   */
  versementLiberatoire?: boolean;
  /**
   * Taux de prélèvement à la source, en %, appliqué au bénéfice imposable (sans versement libératoire). Défaut : impôt au barème (1 part).
   * @minimum 0
   * @maximum 45
   */
  tauxPrelevementSource?: number;
}

export interface PortageSalarialInput {
  /**
   * Chiffre d'affaires mensuel HT, en euros. Requis sauf si tjm est donné ; prioritaire s'il l'est aussi.
   * @minimum 0
   */
  caMensuel?: number;
  /**
   * Taux journalier moyen HT, en euros : chiffre d'affaires = tjm × joursTravaillesParMois.
   * @minimum 0
   */
  tjm?: number;
  /**
   * Jours facturés par mois, avec tjm.
   * @minimum 0
   * @maximum 31
   * @default 18
   */
  joursTravaillesParMois?: number;
  /**
   * Frais de gestion de la société de portage, en % du chiffre d'affaires.
   * @minimum 0
   * @maximum 100
   * @default 7
   */
  fraisPortagePercent?: number;
  /**
   * Frais professionnels remboursés chaque mois sur justificatifs, en euros.
   * @minimum 0
   * @default 0
   */
  fraisProfessionnels?: number;
  /**
   * Taux de prélèvement à la source, en %. Sans ce champ, il est estimé au barème (1 part) et renvoyé dans tauxPrelevementSource.
   * @minimum 0
   * @maximum 45
   */
  tauxPrelevementSource?: number;
}

export interface ComparatifStatutsInput {
  /**
   * Mode ca : chiffre d'affaires mensuel HT. Mode net : net mensuel après impôt visé. En euros.
   * @minimum 0
   */
  revenuMensuelSouhaite: number;
  /** ca : net obtenu dans chaque statut pour ce chiffre d'affaires ; net : chiffre d'affaires nécessaire dans chaque statut pour ce net. */
  mode: "net" | "ca";
  /**
   * Charges professionnelles mensuelles, en euros (sans effet pour le salarié).
   * @minimum 0
   * @default 0
   */
  chargesMensuelles?: number;
}

export interface SeuilsMicroEntrepriseInput {
  /** Activité : vente, services_bic, services_bnc, liberale_cipav ou mixte (vente et services). */
  activite: "vente" | "services_bic" | "services_bnc" | "liberale_cipav" | "mixte";
  /**
   * Chiffre d'affaires annuel encaissé HT, en euros (activité mixte : total).
   * @minimum 0
   */
  caAnnuel: number;
  /**
   * Activité mixte : part du chiffre d'affaires en prestations de services, en euros.
   * @minimum 0
   */
  caServicesMixte?: number;
  /**
   * Plafond de la micro-entreprise déjà dépassé l'année précédente.
   * @default false
   */
  depassementAnneePrecedente?: boolean;
}

export interface TvaFreelanceInput {
  /**
   * Chiffre d'affaires annuel HT, en euros.
   * @minimum 0
   */
  caHTAnnuel: number;
  /** Activité : vente (marchandises, hébergement), prestations (services) ou specifique (avocats, auteurs, artistes-interprètes). */
  activite: ActiviteTVA;
  /**
   * Taux de TVA sur vos ventes (fraction).
   * @minimum 0
   * @maximum 1
   * @default 0.2
   */
  tauxTVA?: number;
  /**
   * Dépenses professionnelles annuelles TTC soumises à TVA, en euros (TVA déductible).
   * @minimum 0
   * @default 0
   */
  depensesTTC?: number;
  /**
   * Taux moyen de TVA sur ces dépenses (fraction).
   * @minimum 0
   * @maximum 1
   * @default 0.2
   */
  tauxTVADepenses?: number;
  /**
   * Option pour la TVA malgré la franchise.
   * @default false
   */
  optionTVA?: boolean;
}

export interface RetraitePrevoyanceIndependantsInput {
  /**
   * Micro : chiffre d'affaires annuel. Réel : revenu professionnel annuel avant cotisations. En euros.
   * @minimum 0
   */
  revenusAnnuels: number;
  /** Régime : micro (micro-entreprise) ou reel (cotisations de travailleur indépendant). */
  regime: "micro" | "reel";
  /**
   * Micro : activité (vente, services_bic, services_bnc ou liberale_cipav).
   * @default "services_bic"
   */
  activiteMicro?: ActiviteMicro;
  /**
   * Réel : profession (artisan, commercant, liberal ou liberal-cipav).
   * @default "liberal"
   */
  profession?: ProfessionTNS;
}

/** Entrée de chaque outil MCP. */
export interface ToolInputs {
  salaire_brut_en_net: SalaireBrutEnNetInput;
  salaire_net_en_brut: SalaireNetEnBrutInput;
  indemnite_licenciement: IndemniteLicenciementInput;
  rupture_conventionnelle: RuptureConventionnelleInput;
  allocation_chomage: AllocationChomageInput;
  simulation_apl: SimulationAplInput;
  heures_supplementaires: HeuresSupplementairesInput;
  conges_payes_jours_acquis: CongesJoursAcquisInput;
  conges_payes_indemnite: CongesIndemniteInput;
  prime_activite: PrimeActiviteInput;
  indemnites_kilometriques: IndemnitesKilometriquesInput;
  preavis: PreavisInput;
  solde_tout_compte: SoldeToutCompteInput;
  compare_offres: CompareOffresInput;
  freelance_tjm_ca_net: FreelanceTjmCaNetInput;
  auto_entrepreneur: AutoEntrepreneurInput;
  portage_salarial: PortageSalarialInput;
  comparatif_statuts: ComparatifStatutsInput;
  seuils_micro_entreprise: SeuilsMicroEntrepriseInput;
  tva_freelance: TvaFreelanceInput;
  retraite_prevoyance_independants: RetraitePrevoyanceIndependantsInput;
}

// ---------------------------------------------------------------------------------------------------
// Sorties (le serveur ajoute à chacune « source », la page du simulateur à citer)
// ---------------------------------------------------------------------------------------------------

export interface LigneCotisation {
  /** Cotisation ou contribution. */
  label: string;
  /** Assiette du mois, en euros. */
  base: number;
  /** Taux appliqué à l'assiette (fraction). */
  taux: number;
  /** Montant du mois, en euros. */
  montant: number;
  /** false pour la CSG non déductible et la CRDS, réintégrées au net imposable. */
  deductible: boolean;
}

export interface SalaireOutput {
  /** Brut d'un mois habituel, en euros, temps partiel et heures sup compris. */
  brutMensuel: number;
  /** Brut de l'année, en euros, mois de primes et primes compris. */
  brutAnnuel: number;
  /** Brut horaire, en euros. */
  brutHoraire: number;
  /** Net d'un mois habituel avant impôt, en euros. */
  netMensuel: number;
  /** Net de l'année avant impôt, en euros, primes comprises. */
  netAnnuel: number;
  /** Net de l'année avant impôt divisé par 12, en euros (lisse les primes). */
  netMensuelMoyen: number;
  /** Net horaire avant impôt, en euros. */
  netHoraire: number;
  /** Net imposable d'un mois habituel, en euros (base du prélèvement à la source). */
  netImposableMensuel: number;
  /** Net imposable de l'année, en euros. */
  netImposableAnnuel: number;
  /** Montant net social d'un mois habituel, en euros (à déclarer à la CAF ou à la MSA). */
  netSocialMensuel: number;
  /** Montant net social de l'année, en euros. */
  netSocialAnnuel: number;
  /** Taux de prélèvement à la source appliqué, en % : celui fourni, sinon l'estimation au barème (1 part). */
  tauxPrelevementSource: number;
  /** Prélèvement à la source d'un mois habituel, en euros. */
  impotMensuel: number;
  /** Net d'un mois habituel après impôt, en euros. */
  netMensuelApresImpots: number;
  /** Net de l'année après impôt, en euros. */
  netAnnuelApresImpots: number;
  /** Cotisations salariales d'un mois habituel, en euros. */
  cotisationsMensuelles: number;
  /** Réduction de cotisations sur les heures sup d'un mois habituel, en euros. */
  reductionHeuresSup: number;
  /** Détail des cotisations salariales d'un mois habituel. */
  lignes: LigneCotisation[];
}

export interface TrancheIndemnite {
  /** Calcul de la tranche. */
  label: string;
  /** Montant de la tranche, en euros. */
  montant: number;
}

export interface IndemniteLicenciementOutput {
  /** Indemnité retenue, en euros brut : la plus favorable entre légale et conventionnelle. */
  indemniteEstimee: number;
  /** Indemnité légale, en euros brut. */
  indemniteLegale: number;
  /** Indemnité conventionnelle, en euros brut ; null si la convention n'est pas modélisée. */
  indemniteConventionnelle: number | null;
  /** Origine du montant retenu. */
  base: "legale" | "conventionnelle";
  /** Salaire de référence retenu, en euros brut par mois. */
  salaireReference: number;
  /** Ancienneté retenue, en années (mois complets ÷ 12). */
  anciennete: number;
  /** Droit à l'indemnité : 8 mois d'ancienneté et pas de faute grave. */
  eligible: boolean;
  /** Indemnité retenue en mois de salaire. */
  moisDeSalaire: number;
  /** Calcul par tranche d'ancienneté. */
  tranches: TrancheIndemnite[];
  /** Résumé du calcul, ou motif d'une indemnité nulle. */
  detail: string;
  /** Remarques sur la convention collective. */
  notes: string[];
}

export interface IndemniteNegociee {
  /** Part au-delà du minimum légal ou conventionnel, en euros. */
  supraLegale: number;
  /** Part exonérée d'impôt sur le revenu, en euros. */
  exonereImpot: number;
  /** Part imposable, en euros. */
  imposable: number;
  /** Part exonérée de cotisations sociales, en euros. */
  exonereCotisations: number;
  /** Part soumise à cotisations sociales, en euros. */
  soumisCotisations: number;
  /** CSG et CRDS, en euros. */
  csgCrds: number;
  /** Cotisations salariales estimées hors CSG et CRDS, en euros. */
  cotisationsEstimees: number;
  /** Indemnité nette estimée, avant impôt, en euros. */
  netEstime: number;
  /** Différé spécifique d'indemnisation chômage, en jours (150 au plus). */
  differeJours: number;
  /** Contribution patronale spécifique (40 % de la part exonérée de cotisations), en euros. */
  contributionPatronale: number;
  /** Coût total pour l'employeur, en euros. */
  coutEmployeur: number;
}

export interface RuptureConventionnelleOutput {
  /** Indemnité minimale, en euros brut : légale, ou conventionnelle si plus favorable. */
  indemniteLegaleMin: number;
  /** Origine du minimum. */
  base: "legale" | "conventionnelle";
  /** Salaire de référence retenu, en euros brut par mois. */
  salaireReference: number;
  /** Ancienneté retenue, en années (mois complets ÷ 12). */
  anciennete: number;
  /** Minimum en mois de salaire. */
  moisDeSalaire: number;
  /** Calcul du minimum par tranche d'ancienneté. */
  tranches: TrancheIndemnite[];
  /** Résumé du calcul, ou motif d'un minimum nul. */
  detail: string;
  /** Remarques sur la convention collective. */
  notes: string[];
  /** Régime social et fiscal de l'indemnité négociée ; null sans indemniteNegociee. */
  negociee: IndemniteNegociee | null;
}

export interface AllocationChomageOutput {
  /** Droits ouverts : 6 mois travaillés sur la période de référence. */
  eligible: boolean;
  /** Salaire journalier de référence, en euros. */
  sjr: number;
  /** Allocation journalière brute, en euros. */
  allocationJournaliere: number;
  /** Allocation mensuelle brute (30 jours), en euros. */
  allocationMensuelle: number;
  /** Allocation journalière nette, en euros. */
  allocationJournaliereNette: number;
  /** Allocation mensuelle nette (30 jours), en euros. */
  allocationMensuelleNette: number;
  /** Retenue retraite complémentaire par jour, en euros. */
  retenueRetraite: number;
  /** CSG et CRDS par jour, en euros. */
  csgCrds: number;
  /** Durée d'indemnisation, en jours. */
  dureeJours: number;
  /** Durée d'indemnisation, en mois. */
  dureeMois: number;
  /** Allocation réduite de 30 % à partir du 7e mois. */
  degressive: boolean;
  /** Allocation journalière brute à partir du 7e mois, en euros. */
  allocationJournaliereDegressive: number;
  /** Total brut sur toute la durée, en euros. */
  totalBrut: number;
  /** Conclusion. */
  message: string;
  /** Remarques (dégressivité, délais avant le premier versement). */
  notes: string[];
}

export interface SimulationAplOutput {
  /** APL mensuelle estimée, en euros, après CRDS. */
  aplEstimee: number;
  /** Une aide est due. */
  eligible: boolean;
  /** Conclusion. */
  message: string;
  /** Loyer retenu (plafonné), en euros par mois. */
  loyerRetenu: number;
  /** Loyer plafond pour la zone et le foyer, en euros par mois. */
  loyerPlafond: number;
  /** Forfait de charges, en euros par mois. */
  forfaitCharges: number;
  /** Ressources annuelles retenues, en euros. */
  ressourcesRetenues: number;
  /** Participation personnelle du foyer, en euros par mois. */
  participationPersonnelle: number;
  /** Réduction pour loyer très supérieur au plafond, en euros par mois. */
  degressivite: number;
}

export interface HeuresSupplementairesOutput {
  /** Taux horaire brut retenu, en euros. */
  tauxHoraireBrut: number;
  /** Paiement brut des heures au premier taux, en euros. */
  montantBrut25: number;
  /** Paiement brut des heures au second taux, en euros. */
  montantBrut50: number;
  /** Paiement brut des heures complémentaires à 10 %, en euros. */
  montantBrut10: number;
  /** Total brut, en euros. */
  totalBrut: number;
  /** Réduction de cotisations salariales appliquée, en euros. */
  reductionSalariale: number;
  /** Total net estimé, en euros (exonéré d'impôt dans la limite de 7 500 € nets par an). */
  netEstime: number;
}

export interface CongesJoursAcquisOutput {
  /** Jours acquis par le travail effectif. */
  joursTravail: number;
  /** Jours acquis pendant les arrêts maladie. */
  joursMaladie: number;
  /** Total acquis, arrondi au jour supérieur (30 ouvrables ou 25 ouvrés au plus). */
  joursAcquis: number;
}

export interface CongesIndemniteOutput {
  /** Indemnité selon le maintien de salaire, en euros brut. */
  maintienSalaire: number;
  /** Indemnité selon la règle du dixième, en euros brut. */
  regleDixieme: number;
  /** Indemnité due (la plus favorable), en euros brut. */
  indemnite: number;
  /** Méthode retenue. */
  methode: "maintien" | "dixieme";
}

export interface PrimeActiviteOutput {
  /** Prime d'activité mensuelle estimée, en euros. */
  montantMensuelEstime: number;
  /** La prime est versée (15 € au moins). */
  eligible: boolean;
  /** Conclusion. */
  message: string;
  /** Montant forfaitaire du foyer, en euros. */
  montantForfaitaire: number;
  /** Part des revenus professionnels prise en compte (59,85 %), en euros. */
  partRevenus: number;
  /** Bonifications individuelles, en euros. */
  bonification: number;
  /** Ressources du foyer retenues, en euros par mois. */
  ressourcesRetenues: number;
  /** Forfait logement déduit, en euros. */
  forfaitLogement: number;
}

export interface IndemnitesKilometriquesOutput {
  /** Indemnités de l'année, en euros, majoration électrique comprise. */
  montantAnnuelNonImposable: number;
  /** Indemnités avant majoration électrique, en euros. */
  montantBase: number;
  /** Majoration électrique, en euros. */
  majorationElectrique: number;
  /** Formule de la tranche (d = distance en km). */
  formule: string;
  /** Barème et tranche appliqués. */
  tranche: string;
  /** Abattement forfaitaire de 10 % sur les salaires fournis, en euros. */
  abattement10?: number;
  /** Frais réels de l'année (indemnités et autres frais), en euros. */
  totalFraisReels?: number;
  /** Les frais réels dépassent l'abattement de 10 %. */
  fraisReelsPlusAvantageux?: boolean;
}

export interface PreavisOutput {
  /** Durée retenue, dans l'unité de unite. */
  duree: number;
  /** Unité de la durée. */
  unite: PreavisUnite;
  /** Durée légale minimale, même unité ; null quand la loi ne fixe pas de durée. */
  dureeLegale: number | null;
  /** Origine de la durée retenue. */
  origine: "legale" | "conventionnelle" | "usage" | "aucune";
  /** Date de fin estimée (AAAA-MM-JJ), avec dateNotification. */
  dateFin?: string;
  /** Explication. */
  message: string;
  /** Remarques. */
  notes: string[];
}

export interface LigneSolde {
  /** Élément du solde. */
  label: string;
  /** Montant brut, en euros. */
  brut: number;
  /** Montant net estimé, en euros. */
  net: number;
  /** Exonéré de cotisations (indemnité de rupture). */
  exoneree?: boolean;
}

export interface SoldeToutCompteOutput {
  /** Éléments du solde. */
  lignes: LigneSolde[];
  /** Total brut, en euros. */
  totalBrut: number;
  /** Total net estimé, en euros. */
  totalNetEstime: number;
}

export interface DetailOffre {
  /** Net mensuel avant impôt, hors primes, en euros. */
  netMensuel: number;
  /** Net annuel des primes, en euros. */
  netPrimes: number;
  /** Valeur nette des jours de RTT, en euros. */
  valeurRtt: number;
}

export interface CompareOffresOutput {
  /** Offre A : net annuel avant impôt et valeur des RTT, en euros. */
  netA: number;
  /** Offre B : net annuel avant impôt et valeur des RTT, en euros. */
  netB: number;
  /** Écart entre les deux, en euros (valeur absolue). */
  ecart: number;
  /** Offre la plus avantageuse. */
  meilleure: "A" | "B" | "egal";
  /** Détail de l'offre A. */
  detailA: DetailOffre;
  /** Détail de l'offre B. */
  detailB: DetailOffre;
}

export interface LigneFreelance {
  /** Étape du calcul. */
  label: string;
  /** Montant mensuel, en euros (négatif pour une déduction). */
  montant: number;
  /** Précision sur l'étape. */
  hint?: string;
}

export interface FreelanceTjmCaNetOutput {
  /** Chiffre d'affaires mensuel HT retenu, en euros. */
  caMensuel: number;
  /** Cotisations sociales (et frais de gestion en portage), en euros par mois. */
  cotisationsMensuelles: number;
  /** Impôt sur les sociétés, en euros par mois. */
  impotSocietesMensuel: number;
  /** Impôt sur le revenu (barème et prélèvement forfaitaire sur les dividendes), en euros par mois. */
  impotMensuel: number;
  /** Revenu net avant impôt sur le revenu, en euros par mois. */
  netAvantImpotMensuel: number;
  /** Revenu net après impôt et charges, en euros par mois. */
  netApresImpotMensuel: number;
  /** Revenu net après impôt et charges, en euros par an. */
  netApresImpotAnnuel: number;
  /** Du chiffre d'affaires au net, étape par étape. */
  lignes: LigneFreelance[];
  /** Remarques et alertes (activité déficitaire, plafonds dépassés...). */
  notes: string[];
}

export interface AutoEntrepreneurOutput {
  /** Revenu après cotisations, avant impôt, en euros par mois. */
  netMensuel: number;
  /** Revenu après cotisations, avant impôt, en euros par an. */
  netAnnuel: number;
  /** Cotisations sociales et formation professionnelle, en euros par mois. */
  cotisations: number;
  /** Taux global de cotisations appliqué au chiffre d'affaires (fraction). */
  tauxCotisations: number;
  /** Dont contribution à la formation professionnelle, en euros par mois. */
  cfp: number;
  /** Bénéfice imposable de l'année (après abattement), en euros. */
  revenuImposableAnnuel: number;
  /** Impôt sur le revenu, en euros par mois. */
  impotMensuel: number;
  /** Impôt sur le revenu, en euros par an. */
  impotAnnuel: number;
  /** Revenu après cotisations et impôt, en euros par mois. */
  netMensuelApresImpots: number;
  /** Revenu après cotisations et impôt, en euros par an. */
  netAnnuelApresImpots: number;
  /** Plafond de chiffre d'affaires de la micro-entreprise, en euros. */
  plafondAnnuel: number;
  /** Chiffre d'affaires sous le plafond. */
  sousPlafond: boolean;
  /** Franchise en base de TVA. */
  tva: {
    /** Seuil de franchise, en euros. */
    seuil: number;
    /** Seuil majoré (perte immédiate de la franchise), en euros. */
    seuilMajore: number;
    /** franchise, seuil-depasse (TVA au 1er janvier suivant) ou assujetti (TVA immédiate). */
    statut: "franchise" | "seuil-depasse" | "assujetti";
  };
  /** Trimestres de retraite validés dans l'année (0 à 4). */
  trimestresRetraite: number;
  /** Chiffre d'affaires annuel nécessaire pour 4 trimestres, en euros. */
  caPour4Trimestres: number;
  /** Conclusion. */
  message: string;
}

export interface PortageSalarialOutput {
  /** Chiffre d'affaires mensuel HT retenu, en euros. */
  caMensuel: number;
  /** Frais de gestion, en euros par mois. */
  fraisGestion: number;
  /** Frais professionnels remboursés, en euros par mois. */
  fraisRembourses: number;
  /** Cotisations patronales, en euros par mois. */
  chargesPatronales: number;
  /** Salaire brut, en euros par mois. */
  brutMensuel: number;
  /** Cotisations salariales, en euros par mois. */
  cotisationsSalariales: number;
  /** Salaire net avant impôt, en euros par mois. */
  netSalaire: number;
  /** Perçu chaque mois avant impôt (salaire net et frais remboursés), en euros. */
  netMensuel: number;
  /** Net imposable, en euros par mois. */
  netImposable: number;
  /** Taux de prélèvement à la source appliqué, en % : celui fourni, sinon l'estimation au barème (1 part). */
  tauxPrelevementSource: number;
  /** Prélèvement à la source, en euros par mois. */
  impotMensuel: number;
  /** Perçu chaque mois après impôt, en euros. */
  netApresImpot: number;
  /** Salaire brut sous le minimum du portage (75 % du plafond de la Sécurité sociale à temps plein). */
  sousMinimum: boolean;
}

export interface LigneComparatif {
  /** Statut. */
  id: StatutCompare;
  /** Nom du statut. */
  label: string;
  /** Chiffre d'affaires mensuel HT, en euros. */
  caMensuel: number;
  /** Net avant impôt sur le revenu, en euros par mois. */
  netAvantImpot: number;
  /** Net après impôt, en euros par mois. */
  netApresImpot: number;
  /** Cotisations et impôts, en fraction du chiffre d'affaires. */
  tauxPrelevements: number;
}

export interface ComparatifStatutsOutput {
  /** Résultat de chaque statut. */
  lignes: LigneComparatif[];
  /** Statut le plus avantageux : meilleur net (mode ca) ou plus petit chiffre d'affaires (mode net). */
  meilleur: StatutCompare;
}

export interface JaugeSeuil {
  /** Seuil concerné. */
  label: string;
  /** Seuil, en euros de chiffre d'affaires annuel. */
  seuil: number;
  /** Seuil majoré, en euros. */
  seuilMajore?: number;
  /** Chiffre d'affaires comparé au seuil, en euros. */
  valeur: number;
  /** ok, attention (à surveiller) ou depasse. */
  statut: "ok" | "attention" | "depasse";
  /** Conséquence. */
  explication: string;
}

export interface SeuilsMicroEntrepriseOutput {
  /** Plafond micro, franchise de TVA et validation de 4 trimestres de retraite. */
  jauges: JaugeSeuil[];
  /** Chiffre d'affaires restant avant le seuil de franchise de TVA, en euros. */
  margeAvantTVA: number;
  /** Chiffre d'affaires restant avant le plafond de la micro-entreprise, en euros. */
  margeAvantPlafond: number;
}

export interface TvaFreelanceOutput {
  /** Pas de TVA à facturer. */
  franchiseTVA: boolean;
  /** franchise, fin-au-1er-janvier (seuil dépassé), assujetti-immediat (seuil majoré dépassé) ou option. */
  statut: "franchise" | "fin-au-1er-janvier" | "assujetti-immediat" | "option";
  /** Seuil de franchise, en euros. */
  seuilFranchise: number;
  /** Seuil majoré, en euros. */
  seuilMajore: number;
  /** TVA collectée sur l'année, en euros. */
  tvaCollectee: number;
  /** TVA déductible sur l'année, en euros. */
  tvaDeductible: number;
  /** TVA à reverser sur l'année, en euros. */
  tvaAReverser: number;
  /** Chiffre d'affaires TTC de l'année, en euros. */
  caTTC: number;
  /** Conclusion. */
  message: string;
}

export interface LigneMontant {
  /** Cotisation. */
  label: string;
  /** Montant annuel, en euros. */
  montant: number;
}

export interface RetraitePrevoyanceIndependantsOutput {
  /** Cotisations sociales de l'année, en euros. */
  totalCotisations: number;
  /** Dont retraite de base, en euros par an. */
  cotisationRetraiteBase: number;
  /** Dont retraite complémentaire, en euros par an. */
  cotisationRetraiteComplementaire: number;
  /** Dont prévoyance (invalidité-décès et indemnités journalières), en euros par an. */
  cotisationPrevoyance: number;
  /** false en micro BNC et Cipav : la part retraite et prévoyance du taux global n'est pas publiée (ces montants valent alors 0). */
  repartitionConnue: boolean;
  /** Trimestres de retraite validés dans l'année (0 à 4). */
  trimestres: number;
  /** Revenu (chiffre d'affaires en micro) nécessaire pour 4 trimestres, en euros par an. */
  seuil4Trimestres: number;
  /** Indemnité journalière maladie, en euros. */
  indemniteJournaliere: number;
  /** Détail des cotisations. */
  lignes: LigneMontant[];
  /** Conclusion. */
  message: string;
}

/** Sortie de chaque outil MCP (structuredContent, sans « source »). */
export interface ToolOutputs {
  salaire_brut_en_net: SalaireOutput;
  salaire_net_en_brut: SalaireOutput;
  indemnite_licenciement: IndemniteLicenciementOutput;
  rupture_conventionnelle: RuptureConventionnelleOutput;
  allocation_chomage: AllocationChomageOutput;
  simulation_apl: SimulationAplOutput;
  heures_supplementaires: HeuresSupplementairesOutput;
  conges_payes_jours_acquis: CongesJoursAcquisOutput;
  conges_payes_indemnite: CongesIndemniteOutput;
  prime_activite: PrimeActiviteOutput;
  indemnites_kilometriques: IndemnitesKilometriquesOutput;
  preavis: PreavisOutput;
  solde_tout_compte: SoldeToutCompteOutput;
  compare_offres: CompareOffresOutput;
  freelance_tjm_ca_net: FreelanceTjmCaNetOutput;
  auto_entrepreneur: AutoEntrepreneurOutput;
  portage_salarial: PortageSalarialOutput;
  comparatif_statuts: ComparatifStatutsOutput;
  seuils_micro_entreprise: SeuilsMicroEntrepriseOutput;
  tva_freelance: TvaFreelanceOutput;
  retraite_prevoyance_independants: RetraitePrevoyanceIndependantsOutput;
}

export type ToolName = keyof ToolInputs;
