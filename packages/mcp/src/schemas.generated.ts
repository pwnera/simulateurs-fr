// Fichier généré par scripts/gen-schemas.mjs depuis src/contract.ts, ne pas modifier.
type Schemas = Record<string, Record<string, unknown>>;

export const INPUT_SCHEMAS: Schemas = {
  "salaire_brut_en_net": {
    "type": "object",
    "properties": {
      "brutMensuel": {
        "type": "number",
        "description": "Salaire brut mensuel d'un temps plein, en euros, hors primes et heures sup. Pour un temps partiel, donnez le brut du temps plein et la quotité dans tempsTravailPercent.",
        "minimum": 0
      },
      "statut": {
        "type": "string",
        "enum": [
          "non-cadre",
          "cadre",
          "fonction-publique",
          "profession-liberale",
          "portage"
        ],
        "description": "Statut : non-cadre, cadre, fonction-publique (titulaire), profession-liberale (cotisations d'indépendant) ou portage (salarié porté)."
      },
      "tempsTravailPercent": {
        "type": "number",
        "description": "Temps de travail, en % d'un temps plein.",
        "minimum": 1,
        "maximum": 100,
        "default": 100
      },
      "moisPrime": {
        "type": "number",
        "description": "Mois de salaire versés dans l'année (13 avec un 13e mois).",
        "minimum": 12,
        "maximum": 16,
        "default": 12
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source, en %. Sans ce champ, il est estimé au barème (1 part) et renvoyé dans tauxPrelevementSource.",
        "minimum": 0,
        "maximum": 45
      },
      "primesAnnuelle": {
        "type": "number",
        "description": "Primes et bonus bruts de l'année, en euros, en plus des mois de salaire.",
        "minimum": 0,
        "default": 0
      },
      "heuresSupMensuelles": {
        "type": "number",
        "description": "Heures supplémentaires moyennes par mois, majorées de 25 %.",
        "minimum": 0,
        "default": 0
      },
      "mutuelleMensuelle": {
        "type": "number",
        "description": "Part salariale de la mutuelle obligatoire, en euros par mois.",
        "minimum": 0,
        "default": 0
      }
    },
    "required": [
      "brutMensuel",
      "statut"
    ],
    "additionalProperties": false
  },
  "salaire_net_en_brut": {
    "type": "object",
    "properties": {
      "netMensuel": {
        "type": "number",
        "description": "Salaire net mensuel avant impôt visé, en euros, tel que perçu (temps partiel compris).",
        "minimum": 0
      },
      "statut": {
        "type": "string",
        "enum": [
          "non-cadre",
          "cadre",
          "fonction-publique",
          "profession-liberale",
          "portage"
        ],
        "description": "Statut : non-cadre, cadre, fonction-publique (titulaire), profession-liberale (cotisations d'indépendant) ou portage (salarié porté)."
      },
      "tempsTravailPercent": {
        "type": "number",
        "description": "Temps de travail, en % d'un temps plein.",
        "minimum": 1,
        "maximum": 100,
        "default": 100
      },
      "moisPrime": {
        "type": "number",
        "description": "Mois de salaire versés dans l'année (13 avec un 13e mois).",
        "minimum": 12,
        "maximum": 16,
        "default": 12
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source, en %. Sans ce champ, il est estimé au barème (1 part) et renvoyé dans tauxPrelevementSource.",
        "minimum": 0,
        "maximum": 45
      },
      "mutuelleMensuelle": {
        "type": "number",
        "description": "Part salariale de la mutuelle obligatoire, en euros par mois.",
        "minimum": 0,
        "default": 0
      }
    },
    "required": [
      "netMensuel",
      "statut"
    ],
    "additionalProperties": false
  },
  "indemnite_licenciement": {
    "type": "object",
    "properties": {
      "dernierSalaireMensuelBrut": {
        "type": "number",
        "description": "Salaire de référence brut mensuel, en euros : moyenne des 12 derniers mois, primes annuelles proratisées.",
        "minimum": 0
      },
      "moyenne3DerniersMois": {
        "type": "number",
        "description": "Moyenne brute des 3 derniers mois, en euros, primes proratisées. Retenue si elle est plus favorable.",
        "minimum": 0
      },
      "ancienneteAnnees": {
        "type": "number",
        "description": "Ancienneté, en années complètes.",
        "minimum": 0
      },
      "ancienneteMois": {
        "type": "number",
        "description": "Mois d'ancienneté en plus des années complètes.",
        "minimum": 0,
        "default": 0
      },
      "convention": {
        "type": "string",
        "enum": [
          "aucune",
          "syntec",
          "metallurgie",
          "autre"
        ],
        "description": "Convention collective : syntec, metallurgie, autre (non modélisée : indemnité légale) ou aucune.",
        "default": "aucune"
      },
      "categorie": {
        "type": "string",
        "enum": [
          "non-cadre",
          "cadre"
        ],
        "description": "Catégorie pour la convention : cadre (Syntec : ingénieurs et cadres ; Métallurgie : groupes F à I) ou non-cadre.",
        "default": "non-cadre"
      },
      "fauteGrave": {
        "type": "boolean",
        "description": "Licenciement pour faute grave ou lourde : pas d'indemnité.",
        "default": false
      }
    },
    "required": [
      "dernierSalaireMensuelBrut",
      "ancienneteAnnees"
    ],
    "additionalProperties": false
  },
  "rupture_conventionnelle": {
    "type": "object",
    "properties": {
      "dernierSalaireMensuelBrut": {
        "type": "number",
        "description": "Salaire de référence brut mensuel, en euros : moyenne des 12 derniers mois, primes annuelles proratisées.",
        "minimum": 0
      },
      "moyenne3DerniersMois": {
        "type": "number",
        "description": "Moyenne brute des 3 derniers mois, en euros, primes proratisées. Retenue si elle est plus favorable.",
        "minimum": 0
      },
      "ancienneteAnnees": {
        "type": "number",
        "description": "Ancienneté, en années complètes.",
        "minimum": 0
      },
      "ancienneteMois": {
        "type": "number",
        "description": "Mois d'ancienneté en plus des années complètes.",
        "minimum": 0,
        "default": 0
      },
      "convention": {
        "type": "string",
        "enum": [
          "aucune",
          "syntec",
          "metallurgie",
          "autre"
        ],
        "description": "Convention collective : syntec, metallurgie, autre (non modélisée : indemnité légale) ou aucune.",
        "default": "aucune"
      },
      "categorie": {
        "type": "string",
        "enum": [
          "non-cadre",
          "cadre"
        ],
        "description": "Catégorie pour la convention : cadre (Syntec : ingénieurs et cadres ; Métallurgie : groupes F à I) ou non-cadre.",
        "default": "non-cadre"
      },
      "indemniteNegociee": {
        "type": "number",
        "description": "Indemnité brute négociée, en euros. Donne son régime social et fiscal dans negociee.",
        "minimum": 0
      },
      "remunerationAnnuelleN1": {
        "type": "number",
        "description": "Rémunération brute de l'année civile précédente, en euros (plafond d'exonération). Défaut : salaire de référence × 12.",
        "minimum": 0
      },
      "tauxCotisations": {
        "type": "number",
        "description": "Taux de cotisations salariales, CSG et CRDS comprises (fraction), pour estimer le net de l'indemnité négociée.",
        "minimum": 0,
        "maximum": 1,
        "default": 0.22
      }
    },
    "required": [
      "dernierSalaireMensuelBrut",
      "ancienneteAnnees"
    ],
    "additionalProperties": false
  },
  "allocation_chomage": {
    "type": "object",
    "properties": {
      "salaireBrutMensuelMoyen": {
        "type": "number",
        "description": "Salaire brut mensuel moyen sur la période de référence, en euros, primes comprises.",
        "minimum": 0
      },
      "trancheAge": {
        "type": "string",
        "enum": [
          "moins-55",
          "55-56",
          "57-plus"
        ],
        "description": "Âge à la fin du contrat : moins-55, 55-56 ou 57-plus. Fixe la période de référence et la durée maximale.",
        "default": "moins-55"
      },
      "moisTravailles": {
        "type": "number",
        "description": "Mois travaillés sur la période de référence (24 derniers mois, 36 à partir de 55 ans) ; il en faut 6. Défaut : toute la période.",
        "minimum": 0,
        "maximum": 36
      },
      "ruptureConventionnelle": {
        "type": "boolean",
        "description": "Fin de contrat par rupture conventionnelle : durée maximale réduite (fin de contrat depuis le 1er septembre 2026).",
        "default": false
      }
    },
    "required": [
      "salaireBrutMensuelMoyen"
    ],
    "additionalProperties": false
  },
  "simulation_apl": {
    "type": "object",
    "properties": {
      "loyerMensuel": {
        "type": "number",
        "description": "Loyer mensuel hors charges, en euros.",
        "minimum": 0
      },
      "revenusMensuels": {
        "type": "number",
        "description": "Revenus nets mensuels du foyer (salaires, chômage...), en euros, convertis en ressources annuelles. Requis sauf si ressourcesAnnuelles est donné.",
        "minimum": 0
      },
      "ressourcesAnnuelles": {
        "type": "number",
        "description": "Ressources annuelles du foyer au sens de la CAF (net imposable après abattement), en euros. Prioritaire sur revenusMensuels.",
        "minimum": 0
      },
      "couple": {
        "type": "boolean",
        "description": "Vit en couple.",
        "default": false
      },
      "nbEnfants": {
        "type": "number",
        "description": "Nombre de personnes à charge.",
        "minimum": 0,
        "default": 0
      },
      "zone": {
        "type": "string",
        "enum": [
          "1",
          "2",
          "3"
        ],
        "description": "Zone de loyer : 1 (agglomération parisienne), 2 (grandes agglomérations, reste de l'Île-de-France) ou 3 (reste du territoire).",
        "default": "2"
      },
      "colocation": {
        "type": "boolean",
        "description": "Logement en colocation.",
        "default": false
      },
      "etudiant": {
        "type": "boolean",
        "description": "Demandeur étudiant : ressources forfaitaires minimales.",
        "default": false
      },
      "boursier": {
        "type": "boolean",
        "description": "Étudiant boursier : forfait de ressources minoré.",
        "default": false
      }
    },
    "required": [
      "loyerMensuel"
    ],
    "additionalProperties": false
  },
  "heures_supplementaires": {
    "type": "object",
    "properties": {
      "tauxHoraireBrut": {
        "type": "number",
        "description": "Taux horaire brut, en euros. Requis sauf si salaireMensuelBrut est donné ; prioritaire s'il l'est aussi.",
        "minimum": 0
      },
      "salaireMensuelBrut": {
        "type": "number",
        "description": "Salaire brut mensuel, en euros, dont on déduit le taux horaire avec heuresContratHebdo.",
        "minimum": 0
      },
      "heuresContratHebdo": {
        "type": "number",
        "description": "Durée hebdomadaire du contrat, en heures, pour passer de salaireMensuelBrut au taux horaire (au-delà de 35 h, heures sup déjà payées).",
        "minimum": 1,
        "maximum": 48,
        "default": 35
      },
      "heuresSup25": {
        "type": "number",
        "description": "Heures payées au premier taux de majoration (de la 36e à la 43e heure de la semaine), sur la période voulue.",
        "minimum": 0
      },
      "heuresSup50": {
        "type": "number",
        "description": "Heures payées au second taux de majoration (au-delà de la 43e heure), sur la même période.",
        "minimum": 0
      },
      "heuresComp10": {
        "type": "number",
        "description": "Heures complémentaires d'un temps partiel majorées de 10 %, sur la même période.",
        "minimum": 0,
        "default": 0
      },
      "tauxMajoration1": {
        "type": "number",
        "description": "Premier taux de majoration (fraction), si un accord le fixe (10 % au moins).",
        "minimum": 0.1,
        "maximum": 1,
        "default": 0.25
      },
      "tauxMajoration2": {
        "type": "number",
        "description": "Second taux de majoration (fraction), si un accord le fixe (10 % au moins).",
        "minimum": 0.1,
        "maximum": 1,
        "default": 0.5
      },
      "tauxChargesNet": {
        "type": "number",
        "description": "Taux de cotisations salariales (fraction) pour estimer le net, avant la réduction sur les heures sup.",
        "minimum": 0,
        "maximum": 1,
        "default": 0.22
      },
      "reductionSalariale": {
        "type": "boolean",
        "description": "Appliquer la réduction de cotisations salariales sur les heures sup (11,31 % au plus).",
        "default": true
      }
    },
    "required": [
      "heuresSup25",
      "heuresSup50"
    ],
    "additionalProperties": false
  },
  "conges_payes_jours_acquis": {
    "type": "object",
    "properties": {
      "decompte": {
        "type": "string",
        "enum": [
          "ouvrables",
          "ouvres"
        ],
        "description": "Décompte : ouvrables (6 jours par semaine, 30 jours par an) ou ouvres (5 jours par semaine, 25 jours par an)."
      },
      "moisTravailles": {
        "type": "number",
        "description": "Mois de travail effectif ou assimilé (congés, accident du travail, maternité...) sur la période de référence.",
        "minimum": 0,
        "maximum": 12
      },
      "moisMaladie": {
        "type": "number",
        "description": "Mois d'arrêt maladie non professionnelle sur la période (2 jours ouvrables par mois, 24 au plus).",
        "minimum": 0,
        "maximum": 12,
        "default": 0
      }
    },
    "required": [
      "decompte",
      "moisTravailles"
    ],
    "additionalProperties": false
  },
  "conges_payes_indemnite": {
    "type": "object",
    "properties": {
      "decompte": {
        "type": "string",
        "enum": [
          "ouvrables",
          "ouvres"
        ],
        "description": "Décompte : ouvrables (6 jours par semaine, 30 jours par an) ou ouvres (5 jours par semaine, 25 jours par an)."
      },
      "jours": {
        "type": "number",
        "description": "Jours de congés à indemniser (pris ou non pris).",
        "minimum": 0
      },
      "joursAcquisPeriode": {
        "type": "number",
        "description": "Jours acquis sur la période de référence, base de la règle du dixième (30 ouvrables ou 25 ouvrés pour une année complète).",
        "minimum": 0
      },
      "salaireBrutMensuel": {
        "type": "number",
        "description": "Salaire brut mensuel habituel, en euros (maintien de salaire).",
        "minimum": 0
      },
      "remunerationReference": {
        "type": "number",
        "description": "Rémunération brute de la période de référence, en euros (règle du dixième). Défaut : salaireBrutMensuel × 12.",
        "minimum": 0
      }
    },
    "required": [
      "decompte",
      "jours",
      "joursAcquisPeriode",
      "salaireBrutMensuel"
    ],
    "additionalProperties": false
  },
  "prime_activite": {
    "type": "object",
    "properties": {
      "revenusMensuels": {
        "type": "number",
        "description": "Revenus professionnels nets mensuels du demandeur, en euros.",
        "minimum": 0
      },
      "couple": {
        "type": "boolean",
        "description": "Vit en couple.",
        "default": false
      },
      "revenusConjoint": {
        "type": "number",
        "description": "Revenus professionnels nets mensuels du conjoint, en euros (couple seulement).",
        "minimum": 0,
        "default": 0
      },
      "nbEnfants": {
        "type": "number",
        "description": "Nombre d'enfants à charge.",
        "minimum": 0,
        "default": 0
      },
      "autresRessources": {
        "type": "number",
        "description": "Autres ressources mensuelles du foyer (chômage, pensions, allocations familiales...), en euros.",
        "minimum": 0,
        "default": 0
      },
      "logement": {
        "type": "string",
        "enum": [
          "locataire-aide",
          "locataire-sans-aide",
          "proprietaire",
          "heberge"
        ],
        "description": "Logement : locataire-aide (perçoit une aide au logement), locataire-sans-aide, proprietaire ou heberge (à titre gratuit). Fixe le forfait logement.",
        "default": "locataire-sans-aide"
      },
      "aideLogement": {
        "type": "number",
        "description": "Aide au logement perçue, en euros par mois (logement locataire-aide) : le forfait retenu est le plus petit de cette aide et du forfait.",
        "minimum": 0
      }
    },
    "required": [
      "revenusMensuels"
    ],
    "additionalProperties": false
  },
  "indemnites_kilometriques": {
    "type": "object",
    "properties": {
      "puissanceFiscale": {
        "type": "number",
        "description": "Puissance fiscale, en chevaux fiscaux (CV). Sans effet pour un cyclomoteur (indiquez 0).",
        "minimum": 0
      },
      "distanceAnnuelle": {
        "type": "number",
        "description": "Distance parcourue à titre professionnel dans l'année, en km.",
        "minimum": 0
      },
      "typeVehicule": {
        "type": "string",
        "enum": [
          "voiture",
          "moto",
          "cyclomoteur"
        ],
        "description": "Véhicule : voiture, moto ou cyclomoteur.",
        "default": "voiture"
      },
      "electrique": {
        "type": "boolean",
        "description": "Véhicule 100 % électrique : barème majoré de 20 %.",
        "default": false
      },
      "salairesNetsImposables": {
        "type": "number",
        "description": "Salaires nets imposables de l'année, en euros, pour comparer les frais réels à l'abattement de 10 %.",
        "minimum": 0
      },
      "autresFraisReels": {
        "type": "number",
        "description": "Autres frais réels déductibles de l'année (repas, formation...), en euros, ajoutés à la comparaison.",
        "minimum": 0,
        "default": 0
      }
    },
    "required": [
      "puissanceFiscale",
      "distanceAnnuelle"
    ],
    "additionalProperties": false
  },
  "preavis": {
    "type": "object",
    "properties": {
      "type": {
        "type": "string",
        "enum": [
          "demission",
          "licenciement",
          "depart-retraite",
          "mise-retraite",
          "essai-employeur",
          "essai-salarie"
        ],
        "description": "Situation : demission, licenciement, depart-retraite (à l'initiative du salarié), mise-retraite (par l'employeur), essai-employeur ou essai-salarie (rupture de la période d'essai par l'un ou l'autre)."
      },
      "ancienneteAnnees": {
        "type": "number",
        "description": "Ancienneté, en années complètes.",
        "minimum": 0
      },
      "ancienneteMois": {
        "type": "number",
        "description": "Mois d'ancienneté en plus des années complètes.",
        "minimum": 0,
        "default": 0
      },
      "cadre": {
        "type": "boolean",
        "description": "Salarié cadre (durée d'usage pour une démission).",
        "default": false
      },
      "fauteGrave": {
        "type": "boolean",
        "description": "Licenciement pour faute grave ou lourde : pas de préavis.",
        "default": false
      },
      "travailleurHandicape": {
        "type": "boolean",
        "description": "Bénéficiaire de l'obligation d'emploi des travailleurs handicapés : préavis doublé, 3 mois au plus.",
        "default": false
      },
      "dureeConventionnelleMois": {
        "type": "number",
        "description": "Durée prévue par la convention collective ou le contrat, en mois, retenue si elle est plus favorable.",
        "minimum": 0
      },
      "presenceJours": {
        "type": "number",
        "description": "Rupture de période d'essai : jours calendaires de présence dans l'entreprise. Défaut : déduit de l'ancienneté.",
        "minimum": 0
      },
      "dateNotification": {
        "type": "string",
        "description": "Date de notification, point de départ du préavis (AAAA-MM-JJ). Donne la date de fin estimée.",
        "format": "date"
      }
    },
    "required": [
      "type",
      "ancienneteAnnees"
    ],
    "additionalProperties": false
  },
  "solde_tout_compte": {
    "type": "object",
    "properties": {
      "salaireBrutMensuel": {
        "type": "number",
        "description": "Salaire brut mensuel, en euros.",
        "minimum": 0
      },
      "joursTravaillesDansLeMois": {
        "type": "number",
        "description": "Jours ouvrés travaillés dans le mois du départ.",
        "minimum": 0
      },
      "joursOuvresMois": {
        "type": "number",
        "description": "Jours ouvrés du mois du départ (souvent 20 à 23).",
        "minimum": 1,
        "maximum": 31
      },
      "joursCongesNonPris": {
        "type": "number",
        "description": "Jours de congés acquis et non pris, dans le décompte de decompteConges.",
        "minimum": 0
      },
      "decompteConges": {
        "type": "string",
        "enum": [
          "ouvrables",
          "ouvres"
        ],
        "description": "Décompte des congés : ouvres (5 jours par semaine) ou ouvrables (6 jours par semaine).",
        "default": "ouvres"
      },
      "joursAcquisPeriode": {
        "type": "number",
        "description": "Jours acquis sur la période de référence (règle du dixième). Défaut : 25 ouvrés ou 30 ouvrables ; en CDD, les jours non pris.",
        "minimum": 0
      },
      "remunerationReferenceConges": {
        "type": "number",
        "description": "Rémunération brute de la période de référence des congés, en euros (règle du dixième). Défaut : salaire × 12 ; en CDD, rémunération totale et prime de précarité.",
        "minimum": 0
      },
      "preavisNonEffectueMois": {
        "type": "number",
        "description": "Mois de préavis non effectués à la demande de l'employeur (indemnité compensatrice).",
        "minimum": 0,
        "default": 0
      },
      "moisPourTreizieme": {
        "type": "number",
        "description": "Mois travaillés dans l'année en cours, pour un 13e mois au prorata (0 : pas de 13e mois).",
        "minimum": 0,
        "maximum": 12,
        "default": 0
      },
      "remunerationTotaleCDD": {
        "type": "number",
        "description": "CDD : rémunération brute totale versée pendant le contrat, en euros (prime de précarité de 10 %).",
        "minimum": 0
      },
      "indemniteRupture": {
        "type": "number",
        "description": "Indemnité de rupture brute (licenciement, rupture conventionnelle), en euros, comptée sans cotisations.",
        "minimum": 0
      },
      "tauxCotisations": {
        "type": "number",
        "description": "Taux de cotisations salariales (fraction) pour estimer les montants nets.",
        "minimum": 0,
        "maximum": 1,
        "default": 0.22
      }
    },
    "required": [
      "salaireBrutMensuel",
      "joursTravaillesDansLeMois",
      "joursOuvresMois",
      "joursCongesNonPris"
    ],
    "additionalProperties": false
  },
  "compare_offres": {
    "type": "object",
    "properties": {
      "offreA": {
        "type": "object",
        "properties": {
          "brutMensuel": {
            "type": "number",
            "description": "Salaire brut mensuel, en euros.",
            "minimum": 0
          },
          "statut": {
            "type": "string",
            "enum": [
              "non-cadre",
              "cadre"
            ],
            "description": "Statut : non-cadre ou cadre."
          },
          "primesAnnuelle": {
            "type": "number",
            "description": "Primes et bonus bruts de l'année, en euros.",
            "minimum": 0,
            "default": 0
          },
          "rttJours": {
            "type": "number",
            "description": "Jours de RTT par an, valorisés au salaire net journalier.",
            "minimum": 0,
            "default": 0
          }
        },
        "required": [
          "brutMensuel",
          "statut"
        ],
        "additionalProperties": false,
        "description": "Offre A."
      },
      "offreB": {
        "type": "object",
        "properties": {
          "brutMensuel": {
            "type": "number",
            "description": "Salaire brut mensuel, en euros.",
            "minimum": 0
          },
          "statut": {
            "type": "string",
            "enum": [
              "non-cadre",
              "cadre"
            ],
            "description": "Statut : non-cadre ou cadre."
          },
          "primesAnnuelle": {
            "type": "number",
            "description": "Primes et bonus bruts de l'année, en euros.",
            "minimum": 0,
            "default": 0
          },
          "rttJours": {
            "type": "number",
            "description": "Jours de RTT par an, valorisés au salaire net journalier.",
            "minimum": 0,
            "default": 0
          }
        },
        "required": [
          "brutMensuel",
          "statut"
        ],
        "additionalProperties": false,
        "description": "Offre B."
      }
    },
    "required": [
      "offreA",
      "offreB"
    ],
    "additionalProperties": false
  },
  "freelance_tjm_ca_net": {
    "type": "object",
    "properties": {
      "statut": {
        "type": "string",
        "enum": [
          "micro",
          "portage",
          "sasu_is",
          "eurl_ir",
          "eurl_is"
        ],
        "description": "Statut : micro (micro-entreprise), portage, sasu_is (SASU à l'IS), eurl_ir (EURL à l'IR) ou eurl_is (EURL à l'IS)."
      },
      "caMensuel": {
        "type": "number",
        "description": "Chiffre d'affaires mensuel HT, en euros. Requis sauf si tjm est donné ; prioritaire s'il l'est aussi.",
        "minimum": 0
      },
      "tjm": {
        "type": "number",
        "description": "Taux journalier moyen HT, en euros : chiffre d'affaires = tjm × joursParMois.",
        "minimum": 0
      },
      "joursParMois": {
        "type": "number",
        "description": "Jours facturés par mois, avec tjm.",
        "minimum": 0,
        "maximum": 31,
        "default": 18
      },
      "chargesMensuelles": {
        "type": "number",
        "description": "Charges professionnelles mensuelles, en euros : déduites en société, remboursées en portage, payées sur le net en micro.",
        "minimum": 0,
        "default": 0
      },
      "activiteMicro": {
        "type": "string",
        "enum": [
          "vente",
          "services_bic",
          "services_bnc",
          "liberale_cipav"
        ],
        "description": "Micro : activité (vente, services_bic, services_bnc ou liberale_cipav).",
        "default": "services_bnc"
      },
      "fraisPortagePercent": {
        "type": "number",
        "description": "Portage : frais de gestion, en % du chiffre d'affaires.",
        "minimum": 0,
        "maximum": 100,
        "default": 7
      },
      "partRemuneration": {
        "type": "number",
        "description": "SASU et EURL à l'IS : part du résultat versée en rémunération, en % ; le reste en dividendes.",
        "minimum": 0,
        "maximum": 100,
        "default": 100
      },
      "capitalSocial": {
        "type": "number",
        "description": "EURL à l'IS : capital social, en euros (les dividendes au-delà de 10 % du capital supportent les cotisations TNS).",
        "minimum": 0,
        "default": 1000
      },
      "professionTNS": {
        "type": "string",
        "enum": [
          "artisan",
          "commercant",
          "liberal",
          "liberal-cipav"
        ],
        "description": "EURL : profession du gérant (artisan, commercant, liberal ou liberal-cipav).",
        "default": "liberal"
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source, en %. Défaut : impôt au barème (1 part).",
        "minimum": 0,
        "maximum": 45
      }
    },
    "required": [
      "statut"
    ],
    "additionalProperties": false
  },
  "auto_entrepreneur": {
    "type": "object",
    "properties": {
      "caAnnuel": {
        "type": "number",
        "description": "Chiffre d'affaires annuel encaissé HT, en euros.",
        "minimum": 0
      },
      "activite": {
        "type": "string",
        "enum": [
          "vente",
          "services_bic",
          "services_bnc",
          "liberale_cipav"
        ],
        "description": "Activité : vente (marchandises, hébergement), services_bic (prestations commerciales ou artisanales), services_bnc (prestations libérales, Urssaf) ou liberale_cipav (professions libérales de la Cipav)."
      },
      "acre": {
        "type": "string",
        "enum": [
          "non",
          "50",
          "25"
        ],
        "description": "ACRE : non, 50 (création avant le 1er juillet 2026, cotisations réduites de moitié) ou 25 (création depuis, réduites de 25 %).",
        "default": "non"
      },
      "artisan": {
        "type": "boolean",
        "description": "Artisan inscrit au répertoire des métiers : formation professionnelle à 0,3 % au lieu de 0,1 %.",
        "default": false
      },
      "versementLiberatoire": {
        "type": "boolean",
        "description": "Option pour le versement libératoire de l'impôt.",
        "default": false
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source, en %, appliqué au bénéfice imposable (sans versement libératoire). Défaut : impôt au barème (1 part).",
        "minimum": 0,
        "maximum": 45
      }
    },
    "required": [
      "caAnnuel",
      "activite"
    ],
    "additionalProperties": false
  },
  "portage_salarial": {
    "type": "object",
    "properties": {
      "caMensuel": {
        "type": "number",
        "description": "Chiffre d'affaires mensuel HT, en euros. Requis sauf si tjm est donné ; prioritaire s'il l'est aussi.",
        "minimum": 0
      },
      "tjm": {
        "type": "number",
        "description": "Taux journalier moyen HT, en euros : chiffre d'affaires = tjm × joursTravaillesParMois.",
        "minimum": 0
      },
      "joursTravaillesParMois": {
        "type": "number",
        "description": "Jours facturés par mois, avec tjm.",
        "minimum": 0,
        "maximum": 31,
        "default": 18
      },
      "fraisPortagePercent": {
        "type": "number",
        "description": "Frais de gestion de la société de portage, en % du chiffre d'affaires.",
        "minimum": 0,
        "maximum": 100,
        "default": 7
      },
      "fraisProfessionnels": {
        "type": "number",
        "description": "Frais professionnels remboursés chaque mois sur justificatifs, en euros.",
        "minimum": 0,
        "default": 0
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source, en %. Sans ce champ, il est estimé au barème (1 part) et renvoyé dans tauxPrelevementSource.",
        "minimum": 0,
        "maximum": 45
      }
    },
    "additionalProperties": false
  },
  "comparatif_statuts": {
    "type": "object",
    "properties": {
      "revenuMensuelSouhaite": {
        "type": "number",
        "description": "Mode ca : chiffre d'affaires mensuel HT. Mode net : net mensuel après impôt visé. En euros.",
        "minimum": 0
      },
      "mode": {
        "type": "string",
        "enum": [
          "net",
          "ca"
        ],
        "description": "ca : net obtenu dans chaque statut pour ce chiffre d'affaires ; net : chiffre d'affaires nécessaire dans chaque statut pour ce net."
      },
      "chargesMensuelles": {
        "type": "number",
        "description": "Charges professionnelles mensuelles, en euros (sans effet pour le salarié).",
        "minimum": 0,
        "default": 0
      }
    },
    "required": [
      "revenuMensuelSouhaite",
      "mode"
    ],
    "additionalProperties": false
  },
  "seuils_micro_entreprise": {
    "type": "object",
    "properties": {
      "activite": {
        "type": "string",
        "enum": [
          "vente",
          "services_bic",
          "services_bnc",
          "liberale_cipav",
          "mixte"
        ],
        "description": "Activité : vente, services_bic, services_bnc, liberale_cipav ou mixte (vente et services)."
      },
      "caAnnuel": {
        "type": "number",
        "description": "Chiffre d'affaires annuel encaissé HT, en euros (activité mixte : total).",
        "minimum": 0
      },
      "caServicesMixte": {
        "type": "number",
        "description": "Activité mixte : part du chiffre d'affaires en prestations de services, en euros.",
        "minimum": 0
      },
      "depassementAnneePrecedente": {
        "type": "boolean",
        "description": "Plafond de la micro-entreprise déjà dépassé l'année précédente.",
        "default": false
      }
    },
    "required": [
      "activite",
      "caAnnuel"
    ],
    "additionalProperties": false
  },
  "tva_freelance": {
    "type": "object",
    "properties": {
      "caHTAnnuel": {
        "type": "number",
        "description": "Chiffre d'affaires annuel HT, en euros.",
        "minimum": 0
      },
      "activite": {
        "type": "string",
        "enum": [
          "vente",
          "prestations",
          "specifique"
        ],
        "description": "Activité : vente (marchandises, hébergement), prestations (services) ou specifique (avocats, auteurs, artistes-interprètes)."
      },
      "tauxTVA": {
        "type": "number",
        "description": "Taux de TVA sur vos ventes (fraction).",
        "minimum": 0,
        "maximum": 1,
        "default": 0.2
      },
      "depensesTTC": {
        "type": "number",
        "description": "Dépenses professionnelles annuelles TTC soumises à TVA, en euros (TVA déductible).",
        "minimum": 0,
        "default": 0
      },
      "tauxTVADepenses": {
        "type": "number",
        "description": "Taux moyen de TVA sur ces dépenses (fraction).",
        "minimum": 0,
        "maximum": 1,
        "default": 0.2
      },
      "optionTVA": {
        "type": "boolean",
        "description": "Option pour la TVA malgré la franchise.",
        "default": false
      }
    },
    "required": [
      "caHTAnnuel",
      "activite"
    ],
    "additionalProperties": false
  },
  "retraite_prevoyance_independants": {
    "type": "object",
    "properties": {
      "revenusAnnuels": {
        "type": "number",
        "description": "Micro : chiffre d'affaires annuel. Réel : revenu professionnel annuel avant cotisations. En euros.",
        "minimum": 0
      },
      "regime": {
        "type": "string",
        "enum": [
          "micro",
          "reel"
        ],
        "description": "Régime : micro (micro-entreprise) ou reel (cotisations de travailleur indépendant)."
      },
      "activiteMicro": {
        "type": "string",
        "enum": [
          "vente",
          "services_bic",
          "services_bnc",
          "liberale_cipav"
        ],
        "description": "Micro : activité (vente, services_bic, services_bnc ou liberale_cipav).",
        "default": "services_bic"
      },
      "profession": {
        "type": "string",
        "enum": [
          "artisan",
          "commercant",
          "liberal",
          "liberal-cipav"
        ],
        "description": "Réel : profession (artisan, commercant, liberal ou liberal-cipav).",
        "default": "liberal"
      }
    },
    "required": [
      "revenusAnnuels",
      "regime"
    ],
    "additionalProperties": false
  }
};

export const OUTPUT_SCHEMAS: Schemas = {
  "salaire_brut_en_net": {
    "type": "object",
    "properties": {
      "brutMensuel": {
        "type": "number",
        "description": "Brut d'un mois habituel, en euros, temps partiel et heures sup compris."
      },
      "brutAnnuel": {
        "type": "number",
        "description": "Brut de l'année, en euros, mois de primes et primes compris."
      },
      "brutHoraire": {
        "type": "number",
        "description": "Brut horaire, en euros."
      },
      "netMensuel": {
        "type": "number",
        "description": "Net d'un mois habituel avant impôt, en euros."
      },
      "netAnnuel": {
        "type": "number",
        "description": "Net de l'année avant impôt, en euros, primes comprises."
      },
      "netMensuelMoyen": {
        "type": "number",
        "description": "Net de l'année avant impôt divisé par 12, en euros (lisse les primes)."
      },
      "netHoraire": {
        "type": "number",
        "description": "Net horaire avant impôt, en euros."
      },
      "netImposableMensuel": {
        "type": "number",
        "description": "Net imposable d'un mois habituel, en euros (base du prélèvement à la source)."
      },
      "netImposableAnnuel": {
        "type": "number",
        "description": "Net imposable de l'année, en euros."
      },
      "netSocialMensuel": {
        "type": "number",
        "description": "Montant net social d'un mois habituel, en euros (à déclarer à la CAF ou à la MSA)."
      },
      "netSocialAnnuel": {
        "type": "number",
        "description": "Montant net social de l'année, en euros."
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source appliqué, en % : celui fourni, sinon l'estimation au barème (1 part)."
      },
      "impotMensuel": {
        "type": "number",
        "description": "Prélèvement à la source d'un mois habituel, en euros."
      },
      "netMensuelApresImpots": {
        "type": "number",
        "description": "Net d'un mois habituel après impôt, en euros."
      },
      "netAnnuelApresImpots": {
        "type": "number",
        "description": "Net de l'année après impôt, en euros."
      },
      "cotisationsMensuelles": {
        "type": "number",
        "description": "Cotisations salariales d'un mois habituel, en euros."
      },
      "reductionHeuresSup": {
        "type": "number",
        "description": "Réduction de cotisations sur les heures sup d'un mois habituel, en euros."
      },
      "lignes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Cotisation ou contribution."
            },
            "base": {
              "type": "number",
              "description": "Assiette du mois, en euros."
            },
            "taux": {
              "type": "number",
              "description": "Taux appliqué à l'assiette (fraction)."
            },
            "montant": {
              "type": "number",
              "description": "Montant du mois, en euros."
            },
            "deductible": {
              "type": "boolean",
              "description": "false pour la CSG non déductible et la CRDS, réintégrées au net imposable."
            }
          },
          "required": [
            "label",
            "base",
            "taux",
            "montant",
            "deductible"
          ],
          "additionalProperties": false
        },
        "description": "Détail des cotisations salariales d'un mois habituel."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "brutMensuel",
      "brutAnnuel",
      "brutHoraire",
      "netMensuel",
      "netAnnuel",
      "netMensuelMoyen",
      "netHoraire",
      "netImposableMensuel",
      "netImposableAnnuel",
      "netSocialMensuel",
      "netSocialAnnuel",
      "tauxPrelevementSource",
      "impotMensuel",
      "netMensuelApresImpots",
      "netAnnuelApresImpots",
      "cotisationsMensuelles",
      "reductionHeuresSup",
      "lignes",
      "source"
    ],
    "additionalProperties": false
  },
  "salaire_net_en_brut": {
    "type": "object",
    "properties": {
      "brutMensuel": {
        "type": "number",
        "description": "Brut d'un mois habituel, en euros, temps partiel et heures sup compris."
      },
      "brutAnnuel": {
        "type": "number",
        "description": "Brut de l'année, en euros, mois de primes et primes compris."
      },
      "brutHoraire": {
        "type": "number",
        "description": "Brut horaire, en euros."
      },
      "netMensuel": {
        "type": "number",
        "description": "Net d'un mois habituel avant impôt, en euros."
      },
      "netAnnuel": {
        "type": "number",
        "description": "Net de l'année avant impôt, en euros, primes comprises."
      },
      "netMensuelMoyen": {
        "type": "number",
        "description": "Net de l'année avant impôt divisé par 12, en euros (lisse les primes)."
      },
      "netHoraire": {
        "type": "number",
        "description": "Net horaire avant impôt, en euros."
      },
      "netImposableMensuel": {
        "type": "number",
        "description": "Net imposable d'un mois habituel, en euros (base du prélèvement à la source)."
      },
      "netImposableAnnuel": {
        "type": "number",
        "description": "Net imposable de l'année, en euros."
      },
      "netSocialMensuel": {
        "type": "number",
        "description": "Montant net social d'un mois habituel, en euros (à déclarer à la CAF ou à la MSA)."
      },
      "netSocialAnnuel": {
        "type": "number",
        "description": "Montant net social de l'année, en euros."
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source appliqué, en % : celui fourni, sinon l'estimation au barème (1 part)."
      },
      "impotMensuel": {
        "type": "number",
        "description": "Prélèvement à la source d'un mois habituel, en euros."
      },
      "netMensuelApresImpots": {
        "type": "number",
        "description": "Net d'un mois habituel après impôt, en euros."
      },
      "netAnnuelApresImpots": {
        "type": "number",
        "description": "Net de l'année après impôt, en euros."
      },
      "cotisationsMensuelles": {
        "type": "number",
        "description": "Cotisations salariales d'un mois habituel, en euros."
      },
      "reductionHeuresSup": {
        "type": "number",
        "description": "Réduction de cotisations sur les heures sup d'un mois habituel, en euros."
      },
      "lignes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Cotisation ou contribution."
            },
            "base": {
              "type": "number",
              "description": "Assiette du mois, en euros."
            },
            "taux": {
              "type": "number",
              "description": "Taux appliqué à l'assiette (fraction)."
            },
            "montant": {
              "type": "number",
              "description": "Montant du mois, en euros."
            },
            "deductible": {
              "type": "boolean",
              "description": "false pour la CSG non déductible et la CRDS, réintégrées au net imposable."
            }
          },
          "required": [
            "label",
            "base",
            "taux",
            "montant",
            "deductible"
          ],
          "additionalProperties": false
        },
        "description": "Détail des cotisations salariales d'un mois habituel."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "brutMensuel",
      "brutAnnuel",
      "brutHoraire",
      "netMensuel",
      "netAnnuel",
      "netMensuelMoyen",
      "netHoraire",
      "netImposableMensuel",
      "netImposableAnnuel",
      "netSocialMensuel",
      "netSocialAnnuel",
      "tauxPrelevementSource",
      "impotMensuel",
      "netMensuelApresImpots",
      "netAnnuelApresImpots",
      "cotisationsMensuelles",
      "reductionHeuresSup",
      "lignes",
      "source"
    ],
    "additionalProperties": false
  },
  "indemnite_licenciement": {
    "type": "object",
    "properties": {
      "indemniteEstimee": {
        "type": "number",
        "description": "Indemnité retenue, en euros brut : la plus favorable entre légale et conventionnelle."
      },
      "indemniteLegale": {
        "type": "number",
        "description": "Indemnité légale, en euros brut."
      },
      "indemniteConventionnelle": {
        "type": [
          "number",
          "null"
        ],
        "description": "Indemnité conventionnelle, en euros brut ; null si la convention n'est pas modélisée."
      },
      "base": {
        "type": "string",
        "enum": [
          "legale",
          "conventionnelle"
        ],
        "description": "Origine du montant retenu."
      },
      "salaireReference": {
        "type": "number",
        "description": "Salaire de référence retenu, en euros brut par mois."
      },
      "anciennete": {
        "type": "number",
        "description": "Ancienneté retenue, en années (mois complets ÷ 12)."
      },
      "eligible": {
        "type": "boolean",
        "description": "Droit à l'indemnité : 8 mois d'ancienneté et pas de faute grave."
      },
      "moisDeSalaire": {
        "type": "number",
        "description": "Indemnité retenue en mois de salaire."
      },
      "tranches": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Calcul de la tranche."
            },
            "montant": {
              "type": "number",
              "description": "Montant de la tranche, en euros."
            }
          },
          "required": [
            "label",
            "montant"
          ],
          "additionalProperties": false
        },
        "description": "Calcul par tranche d'ancienneté."
      },
      "detail": {
        "type": "string",
        "description": "Résumé du calcul, ou motif d'une indemnité nulle."
      },
      "notes": {
        "type": "array",
        "items": {
          "type": "string"
        },
        "description": "Remarques sur la convention collective."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "indemniteEstimee",
      "indemniteLegale",
      "indemniteConventionnelle",
      "base",
      "salaireReference",
      "anciennete",
      "eligible",
      "moisDeSalaire",
      "tranches",
      "detail",
      "notes",
      "source"
    ],
    "additionalProperties": false
  },
  "rupture_conventionnelle": {
    "type": "object",
    "properties": {
      "indemniteLegaleMin": {
        "type": "number",
        "description": "Indemnité minimale, en euros brut : légale, ou conventionnelle si plus favorable."
      },
      "base": {
        "type": "string",
        "enum": [
          "legale",
          "conventionnelle"
        ],
        "description": "Origine du minimum."
      },
      "salaireReference": {
        "type": "number",
        "description": "Salaire de référence retenu, en euros brut par mois."
      },
      "anciennete": {
        "type": "number",
        "description": "Ancienneté retenue, en années (mois complets ÷ 12)."
      },
      "moisDeSalaire": {
        "type": "number",
        "description": "Minimum en mois de salaire."
      },
      "tranches": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Calcul de la tranche."
            },
            "montant": {
              "type": "number",
              "description": "Montant de la tranche, en euros."
            }
          },
          "required": [
            "label",
            "montant"
          ],
          "additionalProperties": false
        },
        "description": "Calcul du minimum par tranche d'ancienneté."
      },
      "detail": {
        "type": "string",
        "description": "Résumé du calcul, ou motif d'un minimum nul."
      },
      "notes": {
        "type": "array",
        "items": {
          "type": "string"
        },
        "description": "Remarques sur la convention collective."
      },
      "negociee": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "supraLegale": {
                "type": "number",
                "description": "Part au-delà du minimum légal ou conventionnel, en euros."
              },
              "exonereImpot": {
                "type": "number",
                "description": "Part exonérée d'impôt sur le revenu, en euros."
              },
              "imposable": {
                "type": "number",
                "description": "Part imposable, en euros."
              },
              "exonereCotisations": {
                "type": "number",
                "description": "Part exonérée de cotisations sociales, en euros."
              },
              "soumisCotisations": {
                "type": "number",
                "description": "Part soumise à cotisations sociales, en euros."
              },
              "csgCrds": {
                "type": "number",
                "description": "CSG et CRDS, en euros."
              },
              "cotisationsEstimees": {
                "type": "number",
                "description": "Cotisations salariales estimées hors CSG et CRDS, en euros."
              },
              "netEstime": {
                "type": "number",
                "description": "Indemnité nette estimée, avant impôt, en euros."
              },
              "differeJours": {
                "type": "number",
                "description": "Différé spécifique d'indemnisation chômage, en jours (150 au plus)."
              },
              "contributionPatronale": {
                "type": "number",
                "description": "Contribution patronale spécifique (40 % de la part exonérée de cotisations), en euros."
              },
              "coutEmployeur": {
                "type": "number",
                "description": "Coût total pour l'employeur, en euros."
              }
            },
            "required": [
              "supraLegale",
              "exonereImpot",
              "imposable",
              "exonereCotisations",
              "soumisCotisations",
              "csgCrds",
              "cotisationsEstimees",
              "netEstime",
              "differeJours",
              "contributionPatronale",
              "coutEmployeur"
            ],
            "additionalProperties": false
          },
          {
            "type": "null"
          }
        ],
        "description": "Régime social et fiscal de l'indemnité négociée ; null sans indemniteNegociee."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "indemniteLegaleMin",
      "base",
      "salaireReference",
      "anciennete",
      "moisDeSalaire",
      "tranches",
      "detail",
      "notes",
      "negociee",
      "source"
    ],
    "additionalProperties": false
  },
  "allocation_chomage": {
    "type": "object",
    "properties": {
      "eligible": {
        "type": "boolean",
        "description": "Droits ouverts : 6 mois travaillés sur la période de référence."
      },
      "sjr": {
        "type": "number",
        "description": "Salaire journalier de référence, en euros."
      },
      "allocationJournaliere": {
        "type": "number",
        "description": "Allocation journalière brute, en euros."
      },
      "allocationMensuelle": {
        "type": "number",
        "description": "Allocation mensuelle brute (30 jours), en euros."
      },
      "allocationJournaliereNette": {
        "type": "number",
        "description": "Allocation journalière nette, en euros."
      },
      "allocationMensuelleNette": {
        "type": "number",
        "description": "Allocation mensuelle nette (30 jours), en euros."
      },
      "retenueRetraite": {
        "type": "number",
        "description": "Retenue retraite complémentaire par jour, en euros."
      },
      "csgCrds": {
        "type": "number",
        "description": "CSG et CRDS par jour, en euros."
      },
      "dureeJours": {
        "type": "number",
        "description": "Durée d'indemnisation, en jours."
      },
      "dureeMois": {
        "type": "number",
        "description": "Durée d'indemnisation, en mois."
      },
      "degressive": {
        "type": "boolean",
        "description": "Allocation réduite de 30 % à partir du 7e mois."
      },
      "allocationJournaliereDegressive": {
        "type": "number",
        "description": "Allocation journalière brute à partir du 7e mois, en euros."
      },
      "totalBrut": {
        "type": "number",
        "description": "Total brut sur toute la durée, en euros."
      },
      "message": {
        "type": "string",
        "description": "Conclusion."
      },
      "notes": {
        "type": "array",
        "items": {
          "type": "string"
        },
        "description": "Remarques (dégressivité, délais avant le premier versement)."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "eligible",
      "sjr",
      "allocationJournaliere",
      "allocationMensuelle",
      "allocationJournaliereNette",
      "allocationMensuelleNette",
      "retenueRetraite",
      "csgCrds",
      "dureeJours",
      "dureeMois",
      "degressive",
      "allocationJournaliereDegressive",
      "totalBrut",
      "message",
      "notes",
      "source"
    ],
    "additionalProperties": false
  },
  "simulation_apl": {
    "type": "object",
    "properties": {
      "aplEstimee": {
        "type": "number",
        "description": "APL mensuelle estimée, en euros, après CRDS."
      },
      "eligible": {
        "type": "boolean",
        "description": "Une aide est due."
      },
      "message": {
        "type": "string",
        "description": "Conclusion."
      },
      "loyerRetenu": {
        "type": "number",
        "description": "Loyer retenu (plafonné), en euros par mois."
      },
      "loyerPlafond": {
        "type": "number",
        "description": "Loyer plafond pour la zone et le foyer, en euros par mois."
      },
      "forfaitCharges": {
        "type": "number",
        "description": "Forfait de charges, en euros par mois."
      },
      "ressourcesRetenues": {
        "type": "number",
        "description": "Ressources annuelles retenues, en euros."
      },
      "participationPersonnelle": {
        "type": "number",
        "description": "Participation personnelle du foyer, en euros par mois."
      },
      "degressivite": {
        "type": "number",
        "description": "Réduction pour loyer très supérieur au plafond, en euros par mois."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "aplEstimee",
      "eligible",
      "message",
      "loyerRetenu",
      "loyerPlafond",
      "forfaitCharges",
      "ressourcesRetenues",
      "participationPersonnelle",
      "degressivite",
      "source"
    ],
    "additionalProperties": false
  },
  "heures_supplementaires": {
    "type": "object",
    "properties": {
      "tauxHoraireBrut": {
        "type": "number",
        "description": "Taux horaire brut retenu, en euros."
      },
      "montantBrut25": {
        "type": "number",
        "description": "Paiement brut des heures au premier taux, en euros."
      },
      "montantBrut50": {
        "type": "number",
        "description": "Paiement brut des heures au second taux, en euros."
      },
      "montantBrut10": {
        "type": "number",
        "description": "Paiement brut des heures complémentaires à 10 %, en euros."
      },
      "totalBrut": {
        "type": "number",
        "description": "Total brut, en euros."
      },
      "reductionSalariale": {
        "type": "number",
        "description": "Réduction de cotisations salariales appliquée, en euros."
      },
      "netEstime": {
        "type": "number",
        "description": "Total net estimé, en euros (exonéré d'impôt dans la limite de 7 500 € nets par an)."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "tauxHoraireBrut",
      "montantBrut25",
      "montantBrut50",
      "montantBrut10",
      "totalBrut",
      "reductionSalariale",
      "netEstime",
      "source"
    ],
    "additionalProperties": false
  },
  "conges_payes_jours_acquis": {
    "type": "object",
    "properties": {
      "joursTravail": {
        "type": "number",
        "description": "Jours acquis par le travail effectif."
      },
      "joursMaladie": {
        "type": "number",
        "description": "Jours acquis pendant les arrêts maladie."
      },
      "joursAcquis": {
        "type": "number",
        "description": "Total acquis, arrondi au jour supérieur (30 ouvrables ou 25 ouvrés au plus)."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "joursTravail",
      "joursMaladie",
      "joursAcquis",
      "source"
    ],
    "additionalProperties": false
  },
  "conges_payes_indemnite": {
    "type": "object",
    "properties": {
      "maintienSalaire": {
        "type": "number",
        "description": "Indemnité selon le maintien de salaire, en euros brut."
      },
      "regleDixieme": {
        "type": "number",
        "description": "Indemnité selon la règle du dixième, en euros brut."
      },
      "indemnite": {
        "type": "number",
        "description": "Indemnité due (la plus favorable), en euros brut."
      },
      "methode": {
        "type": "string",
        "enum": [
          "maintien",
          "dixieme"
        ],
        "description": "Méthode retenue."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "maintienSalaire",
      "regleDixieme",
      "indemnite",
      "methode",
      "source"
    ],
    "additionalProperties": false
  },
  "prime_activite": {
    "type": "object",
    "properties": {
      "montantMensuelEstime": {
        "type": "number",
        "description": "Prime d'activité mensuelle estimée, en euros."
      },
      "eligible": {
        "type": "boolean",
        "description": "La prime est versée (15 € au moins)."
      },
      "message": {
        "type": "string",
        "description": "Conclusion."
      },
      "montantForfaitaire": {
        "type": "number",
        "description": "Montant forfaitaire du foyer, en euros."
      },
      "partRevenus": {
        "type": "number",
        "description": "Part des revenus professionnels prise en compte (59,85 %), en euros."
      },
      "bonification": {
        "type": "number",
        "description": "Bonifications individuelles, en euros."
      },
      "ressourcesRetenues": {
        "type": "number",
        "description": "Ressources du foyer retenues, en euros par mois."
      },
      "forfaitLogement": {
        "type": "number",
        "description": "Forfait logement déduit, en euros."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "montantMensuelEstime",
      "eligible",
      "message",
      "montantForfaitaire",
      "partRevenus",
      "bonification",
      "ressourcesRetenues",
      "forfaitLogement",
      "source"
    ],
    "additionalProperties": false
  },
  "indemnites_kilometriques": {
    "type": "object",
    "properties": {
      "montantAnnuelNonImposable": {
        "type": "number",
        "description": "Indemnités de l'année, en euros, majoration électrique comprise."
      },
      "montantBase": {
        "type": "number",
        "description": "Indemnités avant majoration électrique, en euros."
      },
      "majorationElectrique": {
        "type": "number",
        "description": "Majoration électrique, en euros."
      },
      "formule": {
        "type": "string",
        "description": "Formule de la tranche (d = distance en km)."
      },
      "tranche": {
        "type": "string",
        "description": "Barème et tranche appliqués."
      },
      "abattement10": {
        "type": "number",
        "description": "Abattement forfaitaire de 10 % sur les salaires fournis, en euros."
      },
      "totalFraisReels": {
        "type": "number",
        "description": "Frais réels de l'année (indemnités et autres frais), en euros."
      },
      "fraisReelsPlusAvantageux": {
        "type": "boolean",
        "description": "Les frais réels dépassent l'abattement de 10 %."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "montantAnnuelNonImposable",
      "montantBase",
      "majorationElectrique",
      "formule",
      "tranche",
      "source"
    ],
    "additionalProperties": false
  },
  "preavis": {
    "type": "object",
    "properties": {
      "duree": {
        "type": "number",
        "description": "Durée retenue, dans l'unité de unite."
      },
      "unite": {
        "type": "string",
        "enum": [
          "mois",
          "semaines",
          "jours",
          "heures"
        ],
        "description": "Unité de la durée."
      },
      "dureeLegale": {
        "type": [
          "number",
          "null"
        ],
        "description": "Durée légale minimale, même unité ; null quand la loi ne fixe pas de durée."
      },
      "origine": {
        "type": "string",
        "enum": [
          "legale",
          "conventionnelle",
          "usage",
          "aucune"
        ],
        "description": "Origine de la durée retenue."
      },
      "dateFin": {
        "type": "string",
        "description": "Date de fin estimée (AAAA-MM-JJ), avec dateNotification."
      },
      "message": {
        "type": "string",
        "description": "Explication."
      },
      "notes": {
        "type": "array",
        "items": {
          "type": "string"
        },
        "description": "Remarques."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "duree",
      "unite",
      "dureeLegale",
      "origine",
      "message",
      "notes",
      "source"
    ],
    "additionalProperties": false
  },
  "solde_tout_compte": {
    "type": "object",
    "properties": {
      "lignes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Élément du solde."
            },
            "brut": {
              "type": "number",
              "description": "Montant brut, en euros."
            },
            "net": {
              "type": "number",
              "description": "Montant net estimé, en euros."
            },
            "exoneree": {
              "type": "boolean",
              "description": "Exonéré de cotisations (indemnité de rupture)."
            }
          },
          "required": [
            "label",
            "brut",
            "net"
          ],
          "additionalProperties": false
        },
        "description": "Éléments du solde."
      },
      "totalBrut": {
        "type": "number",
        "description": "Total brut, en euros."
      },
      "totalNetEstime": {
        "type": "number",
        "description": "Total net estimé, en euros."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "lignes",
      "totalBrut",
      "totalNetEstime",
      "source"
    ],
    "additionalProperties": false
  },
  "compare_offres": {
    "type": "object",
    "properties": {
      "netA": {
        "type": "number",
        "description": "Offre A : net annuel avant impôt et valeur des RTT, en euros."
      },
      "netB": {
        "type": "number",
        "description": "Offre B : net annuel avant impôt et valeur des RTT, en euros."
      },
      "ecart": {
        "type": "number",
        "description": "Écart entre les deux, en euros (valeur absolue)."
      },
      "meilleure": {
        "type": "string",
        "enum": [
          "A",
          "B",
          "egal"
        ],
        "description": "Offre la plus avantageuse."
      },
      "detailA": {
        "type": "object",
        "properties": {
          "netMensuel": {
            "type": "number",
            "description": "Net mensuel avant impôt, hors primes, en euros."
          },
          "netPrimes": {
            "type": "number",
            "description": "Net annuel des primes, en euros."
          },
          "valeurRtt": {
            "type": "number",
            "description": "Valeur nette des jours de RTT, en euros."
          }
        },
        "required": [
          "netMensuel",
          "netPrimes",
          "valeurRtt"
        ],
        "additionalProperties": false,
        "description": "Détail de l'offre A."
      },
      "detailB": {
        "type": "object",
        "properties": {
          "netMensuel": {
            "type": "number",
            "description": "Net mensuel avant impôt, hors primes, en euros."
          },
          "netPrimes": {
            "type": "number",
            "description": "Net annuel des primes, en euros."
          },
          "valeurRtt": {
            "type": "number",
            "description": "Valeur nette des jours de RTT, en euros."
          }
        },
        "required": [
          "netMensuel",
          "netPrimes",
          "valeurRtt"
        ],
        "additionalProperties": false,
        "description": "Détail de l'offre B."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "netA",
      "netB",
      "ecart",
      "meilleure",
      "detailA",
      "detailB",
      "source"
    ],
    "additionalProperties": false
  },
  "freelance_tjm_ca_net": {
    "type": "object",
    "properties": {
      "caMensuel": {
        "type": "number",
        "description": "Chiffre d'affaires mensuel HT retenu, en euros."
      },
      "cotisationsMensuelles": {
        "type": "number",
        "description": "Cotisations sociales (et frais de gestion en portage), en euros par mois."
      },
      "impotSocietesMensuel": {
        "type": "number",
        "description": "Impôt sur les sociétés, en euros par mois."
      },
      "impotMensuel": {
        "type": "number",
        "description": "Impôt sur le revenu (barème et prélèvement forfaitaire sur les dividendes), en euros par mois."
      },
      "netAvantImpotMensuel": {
        "type": "number",
        "description": "Revenu net avant impôt sur le revenu, en euros par mois."
      },
      "netApresImpotMensuel": {
        "type": "number",
        "description": "Revenu net après impôt et charges, en euros par mois."
      },
      "netApresImpotAnnuel": {
        "type": "number",
        "description": "Revenu net après impôt et charges, en euros par an."
      },
      "lignes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Étape du calcul."
            },
            "montant": {
              "type": "number",
              "description": "Montant mensuel, en euros (négatif pour une déduction)."
            },
            "hint": {
              "type": "string",
              "description": "Précision sur l'étape."
            }
          },
          "required": [
            "label",
            "montant"
          ],
          "additionalProperties": false
        },
        "description": "Du chiffre d'affaires au net, étape par étape."
      },
      "notes": {
        "type": "array",
        "items": {
          "type": "string"
        },
        "description": "Remarques et alertes (activité déficitaire, plafonds dépassés...)."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "caMensuel",
      "cotisationsMensuelles",
      "impotSocietesMensuel",
      "impotMensuel",
      "netAvantImpotMensuel",
      "netApresImpotMensuel",
      "netApresImpotAnnuel",
      "lignes",
      "notes",
      "source"
    ],
    "additionalProperties": false
  },
  "auto_entrepreneur": {
    "type": "object",
    "properties": {
      "netMensuel": {
        "type": "number",
        "description": "Revenu après cotisations, avant impôt, en euros par mois."
      },
      "netAnnuel": {
        "type": "number",
        "description": "Revenu après cotisations, avant impôt, en euros par an."
      },
      "cotisations": {
        "type": "number",
        "description": "Cotisations sociales et formation professionnelle, en euros par mois."
      },
      "tauxCotisations": {
        "type": "number",
        "description": "Taux global de cotisations appliqué au chiffre d'affaires (fraction)."
      },
      "cfp": {
        "type": "number",
        "description": "Dont contribution à la formation professionnelle, en euros par mois."
      },
      "revenuImposableAnnuel": {
        "type": "number",
        "description": "Bénéfice imposable de l'année (après abattement), en euros."
      },
      "impotMensuel": {
        "type": "number",
        "description": "Impôt sur le revenu, en euros par mois."
      },
      "impotAnnuel": {
        "type": "number",
        "description": "Impôt sur le revenu, en euros par an."
      },
      "netMensuelApresImpots": {
        "type": "number",
        "description": "Revenu après cotisations et impôt, en euros par mois."
      },
      "netAnnuelApresImpots": {
        "type": "number",
        "description": "Revenu après cotisations et impôt, en euros par an."
      },
      "plafondAnnuel": {
        "type": "number",
        "description": "Plafond de chiffre d'affaires de la micro-entreprise, en euros."
      },
      "sousPlafond": {
        "type": "boolean",
        "description": "Chiffre d'affaires sous le plafond."
      },
      "tva": {
        "type": "object",
        "properties": {
          "seuil": {
            "type": "number",
            "description": "Seuil de franchise, en euros."
          },
          "seuilMajore": {
            "type": "number",
            "description": "Seuil majoré (perte immédiate de la franchise), en euros."
          },
          "statut": {
            "type": "string",
            "enum": [
              "franchise",
              "seuil-depasse",
              "assujetti"
            ],
            "description": "franchise, seuil-depasse (TVA au 1er janvier suivant) ou assujetti (TVA immédiate)."
          }
        },
        "required": [
          "seuil",
          "seuilMajore",
          "statut"
        ],
        "additionalProperties": false,
        "description": "Franchise en base de TVA."
      },
      "trimestresRetraite": {
        "type": "number",
        "description": "Trimestres de retraite validés dans l'année (0 à 4)."
      },
      "caPour4Trimestres": {
        "type": "number",
        "description": "Chiffre d'affaires annuel nécessaire pour 4 trimestres, en euros."
      },
      "message": {
        "type": "string",
        "description": "Conclusion."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "netMensuel",
      "netAnnuel",
      "cotisations",
      "tauxCotisations",
      "cfp",
      "revenuImposableAnnuel",
      "impotMensuel",
      "impotAnnuel",
      "netMensuelApresImpots",
      "netAnnuelApresImpots",
      "plafondAnnuel",
      "sousPlafond",
      "tva",
      "trimestresRetraite",
      "caPour4Trimestres",
      "message",
      "source"
    ],
    "additionalProperties": false
  },
  "portage_salarial": {
    "type": "object",
    "properties": {
      "caMensuel": {
        "type": "number",
        "description": "Chiffre d'affaires mensuel HT retenu, en euros."
      },
      "fraisGestion": {
        "type": "number",
        "description": "Frais de gestion, en euros par mois."
      },
      "fraisRembourses": {
        "type": "number",
        "description": "Frais professionnels remboursés, en euros par mois."
      },
      "chargesPatronales": {
        "type": "number",
        "description": "Cotisations patronales, en euros par mois."
      },
      "brutMensuel": {
        "type": "number",
        "description": "Salaire brut, en euros par mois."
      },
      "cotisationsSalariales": {
        "type": "number",
        "description": "Cotisations salariales, en euros par mois."
      },
      "netSalaire": {
        "type": "number",
        "description": "Salaire net avant impôt, en euros par mois."
      },
      "netMensuel": {
        "type": "number",
        "description": "Perçu chaque mois avant impôt (salaire net et frais remboursés), en euros."
      },
      "netImposable": {
        "type": "number",
        "description": "Net imposable, en euros par mois."
      },
      "tauxPrelevementSource": {
        "type": "number",
        "description": "Taux de prélèvement à la source appliqué, en % : celui fourni, sinon l'estimation au barème (1 part)."
      },
      "impotMensuel": {
        "type": "number",
        "description": "Prélèvement à la source, en euros par mois."
      },
      "netApresImpot": {
        "type": "number",
        "description": "Perçu chaque mois après impôt, en euros."
      },
      "sousMinimum": {
        "type": "boolean",
        "description": "Salaire brut sous le minimum du portage (75 % du plafond de la Sécurité sociale à temps plein)."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "caMensuel",
      "fraisGestion",
      "fraisRembourses",
      "chargesPatronales",
      "brutMensuel",
      "cotisationsSalariales",
      "netSalaire",
      "netMensuel",
      "netImposable",
      "tauxPrelevementSource",
      "impotMensuel",
      "netApresImpot",
      "sousMinimum",
      "source"
    ],
    "additionalProperties": false
  },
  "comparatif_statuts": {
    "type": "object",
    "properties": {
      "lignes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "enum": [
                "salarie",
                "micro",
                "portage",
                "sasu",
                "sasu_dividendes",
                "eurl_ir"
              ],
              "description": "Statut."
            },
            "label": {
              "type": "string",
              "description": "Nom du statut."
            },
            "caMensuel": {
              "type": "number",
              "description": "Chiffre d'affaires mensuel HT, en euros."
            },
            "netAvantImpot": {
              "type": "number",
              "description": "Net avant impôt sur le revenu, en euros par mois."
            },
            "netApresImpot": {
              "type": "number",
              "description": "Net après impôt, en euros par mois."
            },
            "tauxPrelevements": {
              "type": "number",
              "description": "Cotisations et impôts, en fraction du chiffre d'affaires."
            }
          },
          "required": [
            "id",
            "label",
            "caMensuel",
            "netAvantImpot",
            "netApresImpot",
            "tauxPrelevements"
          ],
          "additionalProperties": false
        },
        "description": "Résultat de chaque statut."
      },
      "meilleur": {
        "type": "string",
        "enum": [
          "salarie",
          "micro",
          "portage",
          "sasu",
          "sasu_dividendes",
          "eurl_ir"
        ],
        "description": "Statut le plus avantageux : meilleur net (mode ca) ou plus petit chiffre d'affaires (mode net)."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "lignes",
      "meilleur",
      "source"
    ],
    "additionalProperties": false
  },
  "seuils_micro_entreprise": {
    "type": "object",
    "properties": {
      "jauges": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Seuil concerné."
            },
            "seuil": {
              "type": "number",
              "description": "Seuil, en euros de chiffre d'affaires annuel."
            },
            "seuilMajore": {
              "type": "number",
              "description": "Seuil majoré, en euros."
            },
            "valeur": {
              "type": "number",
              "description": "Chiffre d'affaires comparé au seuil, en euros."
            },
            "statut": {
              "type": "string",
              "enum": [
                "ok",
                "attention",
                "depasse"
              ],
              "description": "ok, attention (à surveiller) ou depasse."
            },
            "explication": {
              "type": "string",
              "description": "Conséquence."
            }
          },
          "required": [
            "label",
            "seuil",
            "valeur",
            "statut",
            "explication"
          ],
          "additionalProperties": false
        },
        "description": "Plafond micro, franchise de TVA et validation de 4 trimestres de retraite."
      },
      "margeAvantTVA": {
        "type": "number",
        "description": "Chiffre d'affaires restant avant le seuil de franchise de TVA, en euros."
      },
      "margeAvantPlafond": {
        "type": "number",
        "description": "Chiffre d'affaires restant avant le plafond de la micro-entreprise, en euros."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "jauges",
      "margeAvantTVA",
      "margeAvantPlafond",
      "source"
    ],
    "additionalProperties": false
  },
  "tva_freelance": {
    "type": "object",
    "properties": {
      "franchiseTVA": {
        "type": "boolean",
        "description": "Pas de TVA à facturer."
      },
      "statut": {
        "type": "string",
        "enum": [
          "franchise",
          "fin-au-1er-janvier",
          "assujetti-immediat",
          "option"
        ],
        "description": "franchise, fin-au-1er-janvier (seuil dépassé), assujetti-immediat (seuil majoré dépassé) ou option."
      },
      "seuilFranchise": {
        "type": "number",
        "description": "Seuil de franchise, en euros."
      },
      "seuilMajore": {
        "type": "number",
        "description": "Seuil majoré, en euros."
      },
      "tvaCollectee": {
        "type": "number",
        "description": "TVA collectée sur l'année, en euros."
      },
      "tvaDeductible": {
        "type": "number",
        "description": "TVA déductible sur l'année, en euros."
      },
      "tvaAReverser": {
        "type": "number",
        "description": "TVA à reverser sur l'année, en euros."
      },
      "caTTC": {
        "type": "number",
        "description": "Chiffre d'affaires TTC de l'année, en euros."
      },
      "message": {
        "type": "string",
        "description": "Conclusion."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "franchiseTVA",
      "statut",
      "seuilFranchise",
      "seuilMajore",
      "tvaCollectee",
      "tvaDeductible",
      "tvaAReverser",
      "caTTC",
      "message",
      "source"
    ],
    "additionalProperties": false
  },
  "retraite_prevoyance_independants": {
    "type": "object",
    "properties": {
      "totalCotisations": {
        "type": "number",
        "description": "Cotisations sociales de l'année, en euros."
      },
      "cotisationRetraiteBase": {
        "type": "number",
        "description": "Dont retraite de base, en euros par an."
      },
      "cotisationRetraiteComplementaire": {
        "type": "number",
        "description": "Dont retraite complémentaire, en euros par an."
      },
      "cotisationPrevoyance": {
        "type": "number",
        "description": "Dont prévoyance (invalidité-décès et indemnités journalières), en euros par an."
      },
      "repartitionConnue": {
        "type": "boolean",
        "description": "false en micro BNC et Cipav : la part retraite et prévoyance du taux global n'est pas publiée (ces montants valent alors 0)."
      },
      "trimestres": {
        "type": "number",
        "description": "Trimestres de retraite validés dans l'année (0 à 4)."
      },
      "seuil4Trimestres": {
        "type": "number",
        "description": "Revenu (chiffre d'affaires en micro) nécessaire pour 4 trimestres, en euros par an."
      },
      "indemniteJournaliere": {
        "type": "number",
        "description": "Indemnité journalière maladie, en euros."
      },
      "lignes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "description": "Cotisation."
            },
            "montant": {
              "type": "number",
              "description": "Montant annuel, en euros."
            }
          },
          "required": [
            "label",
            "montant"
          ],
          "additionalProperties": false
        },
        "description": "Détail des cotisations."
      },
      "message": {
        "type": "string",
        "description": "Conclusion."
      },
      "source": {
        "type": "string",
        "format": "uri",
        "description": "Page du simulateur sur calculsalairebrutnet.fr, à citer."
      }
    },
    "required": [
      "totalCotisations",
      "cotisationRetraiteBase",
      "cotisationRetraiteComplementaire",
      "cotisationPrevoyance",
      "repartitionConnue",
      "trimestres",
      "seuil4Trimestres",
      "indemniteJournaliere",
      "lignes",
      "message",
      "source"
    ],
    "additionalProperties": false
  }
};
