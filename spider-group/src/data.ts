export interface Solution {
  id: string;
  title: string;
  description: string;
  iconName: string; // The Lucide icon string
}

export interface Product {
  id: string;
  name: string;
  category: string;
  badge: string;
  description: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export const SOLUTIONS: Solution[] = [
  {
    id: "biometrie",
    title: "Systèmes Biométriques",
    description: "Contrôle d'accès biométrique pour caisses, salles de tri, bureaux, portes blindées et kiosques ATM. Sécurisation totale de vos infrastructures sensibles.",
    iconName: "fingerprint"
  },
  {
    id: "monetique",
    title: "Compteuses & Trieuses de Billets",
    description: "Machines de comptage simple et de tri multi-devises pour entreprises de commerce et institutions financières. Représentants Magner International en Afrique de l'Ouest.",
    iconName: "coins"
  },
  {
    id: "atm",
    title: "GAB & ATM",
    description: "Distribution, installation et maintenance des distributeurs automatiques de billets. Kiosques blindés mobiles et sécurisation des points de retrait.",
    iconName: "credit-card"
  },
  {
    id: "gfa",
    title: "Systèmes GFA",
    description: "Gestion intelligente des files d'attente pour banques, administrations et institutions. Optimisation du flux client et réduction des temps d'attente.",
    iconName: "users"
  },
  {
    id: "rh",
    title: "Gestion du Temps & Courrier",
    description: "Horodateurs modernes pour la gestion du courrier quotidien, systèmes de pointage du personnel et suivi des ressources humaines multi-départements.",
    iconName: "clock"
  },
  {
    id: "it-solar",
    title: "Équipements & Installation",
    description: "Vente de matériels informatiques, installation solaire, câblage téléphonique et fourniture d'Équipements de Protection Individuelle (EPI).",
    iconName: "shield-alert"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Scanner de Chèques TS240",
    category: "Scanners de Chèques",
    badge: "SCANNER",
    description: "Scanner professionnel de chèques haute vitesse pour traitement bancaire et compensation. Lecture MICR, détection recto-verso, compatible protocoles bancaires UEMOA."
  },
  {
    id: "prod-2",
    name: "Scanner SC8220",
    category: "Scanners de Chèques",
    badge: "SCANNER",
    description: "Scanner de chèques performant à alimentation automatique, idéal pour les volumes de traitement moyens à élevés. Interface USB, pilotes multiplateforme inclus."
  },
  {
    id: "prod-3",
    name: "Magner 100 Plus",
    category: "Compteuses & Trieuses",
    badge: "MAGNER",
    description: "Compteuse-trieuse de billets professionnelle multi-devises. Détection des faux billets intégrée, tri par dénomination, vitesse élevée. Idéale pour les caisses centrales."
  },
  {
    id: "prod-4",
    name: "Magner 125",
    category: "Compteuses & Trieuses",
    badge: "MAGNER",
    description: "Machine de comptage et de tri avancée avec reconnaissance optique des devises. Robustesse industrielle, faible taux d'erreur, maintenance simplifiée. Certifiée banques centrales."
  },
  {
    id: "prod-5",
    name: "Magner 75",
    category: "Compteuses & Trieuses",
    badge: "MAGNER",
    description: "Compteuse de billets compacte et fiable pour agences bancaires et commerces. Comptage rapide mono-devise, interface intuitive, conception robuste pour usage intensif quotidien."
  },
  {
    id: "prod-6",
    name: "AT500",
    category: "Compteuses & Trieuses",
    badge: "COMPTEUSE",
    description: "Compteuse de billets professionnelle avec écran numérique intégré. Comptage précis, détection UV/MG des faux billets, empilage automatique et alimentation continue."
  },
  {
    id: "prod-7",
    name: "Cartouche GC200",
    category: "Accessoires & Consommables",
    badge: "CONSOMMABLE",
    description: "Cartouche d'encre GC200 originale pour imprimantes de reçus et relevés bancaires. Haute durabilité, encre résistante à l'eau. Compatible gamme d'équipements standards."
  },
  {
    id: "prod-8",
    name: "Feuillard",
    category: "Accessoires & Consommables",
    badge: "CONSOMMABLE",
    description: "Feuillard d'emballage de billets professionnel pour machines de comptage et trieuses. Résistance optimale, adhésif contrôlé, compatible toutes marques de cercleuses de billets."
  },
  {
    id: "prod-9",
    name: "Détecteur de Faux Billets",
    category: "Détection",
    badge: "SÉCURITÉ",
    description: "Détecteur de faux billets multi-contrôles : UV, magnétique, infrarouge et détection watermark. Compact, portable, idéal pour points de vente, agences et guichets. Validé BCEAO."
  }
];

export const TIMELINE: TimelineMilestone[] = [
  {
    year: "Fondation",
    title: "Ancrage local",
    subtitle: "Dakar, Sénégal",
    description: "Lancement de la structure avec une équipe dédiée d'ingénieurs en sécurité et informatique d'entreprise."
  },
  {
    year: "Partenariat Magner",
    title: "Le tournant monétique",
    subtitle: "Représentant Officiel",
    description: "Alliance stratégique exclusive devenant le distributeur et service technique agréé de Magner International."
  },
  {
    year: "Expansion Afrique de l'Ouest",
    title: "Déploiement régional",
    subtitle: "Solutions dans 5+ pays",
    description: "Fournisseur privilégié d'équipements bancaires pour de grands réseaux et institutions dans la zone UEMOA."
  }
];
