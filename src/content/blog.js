/**
 * French-only editorial content: SEO guides and blog articles.
 *
 * Legal statements below are limited to what the official texts say (Dahir n° 1-15-108,
 * Décret n° 2-23-441, arrêtés conjoints and Décret n° 2-22-867, see `SOURCES`).
 * Nothing here states criteria, thresholds or deadlines that are not in those texts:
 * readers are always sent back to the Bulletin officiel / Ministry of Tourism.
 *
 * Inline links use [text](/path) and are rendered as internal links.
 */

export const PUBLISHED = "2026-12-03";

export const SOURCES = [
  {
    label: "Loi n° 80-14 relative aux établissements touristiques et aux autres formes d'hébergement touristique, promulguée par le dahir n° 1-15-108 du 18 chaoual 1436 (4 août 2015)",
    href: "https://adala.justice.gov.ma",
  },
  {
    label: "Décret n° 2-23-441 du 24 hija 1444 (13 juillet 2023) pris pour l'application de certaines dispositions de la loi n° 80-14",
    href: "https://mtaess.gov.ma",
  },
  {
    label: "Arrêtés conjoints n° 986-24, 987-24 et 835-24, publiés au Bulletin officiel n° 7407 bis du 29 kaada 1446 (27 mai 2025)",
    href: "https://mtaess.gov.ma",
  },
  {
    label: "Décret n° 2-22-867 approuvant le règlement général de construction des établissements d'hébergement touristique, Bulletin officiel n° 7462 bis du 13 joumada II 1447 (4 décembre 2025)",
    href: "https://mtaess.gov.ma",
  },
];

export const DISCLAIMER =
  "Contenu informatif, qui ne constitue pas un avis juridique. MONCLASSEMENT est un cabinet de conseil privé : il n'est pas une autorité publique, ne délivre aucun classement officiel et ne garantit aucune décision. Seuls les textes publiés au Bulletin officiel et le ministère chargé du tourisme font foi.";

const CITIES =
  "La démarche concerne tous les établissements d'hébergement touristique du Royaume, qu'ils soient situés à Casablanca, Marrakech, Rabat, Agadir, Tanger, Fès, Essaouira, Ouarzazate, Chefchaouen ou Tétouan.";

/* ------------------------------------------------------------------ */
/* Guides: dedicated landing pages for the main targeted searches       */
/* ------------------------------------------------------------------ */

export const GUIDES = [
  {
    slug: "classement-hotelier-maroc",
    path: "/classement-hotelier-maroc",
    seoTitle: "Classement hôtelier au Maroc : normes, procédure, préparation",
    description:
      "Classement hôtelier au Maroc : ce que prévoit la loi 80-14, les normes minimales, la procédure de classement et la préparation du dossier. Guide et accompagnement.",
    h1: "Classement hôtelier au Maroc : comprendre les normes et préparer son établissement",
    lead: "Le classement hôtelier encadre la catégorie d'un établissement d'hébergement touristique. Voici le cadre applicable, les étapes à connaître et la manière de s'y préparer.",
    eyebrow: "Guide",
    related: ["loi", "audit", "accompagnement", "article:comment-obtenir-le-classement-hotel-maroc"],
    sections: [
      {
        h2: "Qu'est-ce que le classement hôtelier ?",
        p: [
          "Au Maroc, le classement des établissements d'hébergement touristique relève de la [loi 80-14](/loi-80-14), promulguée par le dahir n° 1-15-108 du 18 chaoual 1436 (4 août 2015). Cette loi distingue les établissements d'hébergement touristique et les restaurants touristiques, et prévoit plusieurs types d'établissements, dont l'hôtel.",
          "Le classement attribue une catégorie à l'établissement sur la base de normes minimales. Il est prononcé par l'administration : un cabinet de conseil, y compris MONCLASSEMENT, ne classe pas les hôtels et ne peut garantir un résultat.",
        ],
      },
      {
        h2: "Les textes à connaître",
        p: [
          "Le décret n° 2-23-441 du 13 juillet 2023 précise l'application de certaines dispositions de la loi. Ses articles 42 et 43 renvoient à un arrêté conjoint fixant les normes minimales : l'arrêté n° 986-24, publié au Bulletin officiel n° 7407 bis du 27 mai 2025, qui présente en annexes les normes minimales dimensionnelles, fonctionnelles et d'équipement.",
          "L'arrêté n° 835-24, publié au même Bulletin officiel, fixe les modèles des documents administratifs liés au classement des établissements d'hébergement touristique, notamment la demande de classement provisoire et d'autorisation d'exploitation et la décision de classement provisoire.",
        ],
      },
      {
        h2: "Normes d'équipement et normes fonctionnelles",
        p: [
          "Les normes se répartissent entre exigences dimensionnelles et d'équipement (ce que l'établissement possède) et exigences fonctionnelles (la manière dont il fonctionne et dont le service est rendu). Les valeurs et seuils exacts dépendent du type et de la catégorie : ils figurent dans les annexes de l'arrêté et ne doivent pas être repris de mémoire.",
          "Par ailleurs, le décret n° 2-22-867 (Bulletin officiel n° 7462 bis du 4 décembre 2025) approuve le règlement général de construction des établissements d'hébergement touristique. Il ne s'applique pas aux établissements déjà autorisés et en exploitation avant sa publication, sauf en cas de transformation ou d'extension.",
        ],
      },
      {
        h2: "Préparer le dossier de classement",
        p: ["Une bonne préparation consiste à vérifier l'établissement avant le passage de l'administration :"],
        items: [
          "Relire les annexes applicables à votre type d'établissement et à la catégorie visée.",
          "Réaliser un diagnostic de l'existant : équipements, procédures, documents et qualité de service.",
          "Lister les écarts et les corriger selon un plan d'action daté.",
          "Rassembler les pièces administratives en utilisant les modèles officiels.",
          "Former les équipes aux standards de service attendus.",
        ],
      },
      {
        h2: "Renouvellement et suivi du classement",
        p: [
          "Un classement n'est pas un acquis définitif : l'établissement doit rester conforme aux normes de sa catégorie. Les conditions précises de durée, de renouvellement ou de contrôle sont à vérifier dans les textes en vigueur et auprès du ministère, car elles peuvent évoluer. Un audit régulier permet de repérer les dérives avant un contrôle.",
        ],
      },
      {
        h2: "Comment MONCLASSEMENT peut vous aider",
        p: [
          "Nous intervenons en amont, comme cabinet de conseil : [audit hôtelier et rapport de conformité](/services/rapport-conformite), [plan d'action correctif](/services/plan-action), [formation du personnel](/services/formation) et [accompagnement](/services/accompagnement). Nous ne délivrons ni ne garantissons aucun classement.",
          CITIES,
        ],
      },
    ],
    faq: [
      {
        q: "Qui décide du classement d'un hôtel au Maroc ?",
        a: "Le classement est prononcé par l'administration compétente dans le cadre de la loi 80-14 et de ses textes d'application. Un cabinet de conseil prépare l'établissement mais ne décide pas du classement.",
      },
      {
        q: "Où trouver les normes de classement hôtelier ?",
        a: "Dans les annexes de l'arrêté conjoint n° 986-24, publié au Bulletin officiel n° 7407 bis du 27 mai 2025, et sur le site du ministère chargé du tourisme.",
      },
      {
        q: "Un hôtel existant doit-il appliquer le règlement général de construction ?",
        a: "D'après le décret n° 2-22-867, il ne s'applique pas aux établissements autorisés et en exploitation avant sa publication, sauf lors d'une transformation ou d'une extension. Vérifiez votre situation sur le texte officiel.",
      },
    ],
  },
  {
    slug: "audit-hotelier-maroc",
    path: "/audit-hotelier-maroc",
    seoTitle: "Audit hôtelier au Maroc : diagnostic, conformité, plan d'action",
    description:
      "Audit hôtelier au Maroc : diagnostic de l'établissement, vérification des procédures, non-conformités, rapport détaillé et plan d'action correctif. Cabinet de conseil.",
    h1: "Audit hôtelier au Maroc : diagnostiquer, corriger, progresser",
    lead: "Un audit hôtelier mesure l'écart entre votre établissement et les standards visés, puis transforme les constats en actions concrètes.",
    eyebrow: "Guide",
    related: ["visite", "plan", "classement", "article:pourquoi-realiser-un-audit-qualite-hotel"],
    sections: [
      {
        h2: "À quoi sert un audit hôtelier ?",
        p: [
          "L'audit donne une image objective de l'établissement : qualité de service, état des installations, respect des procédures et conformité aux normes applicables. Il sert à préparer un classement ou son maintien, à corriger des insuffisances et à suivre la progression dans le temps.",
        ],
      },
      {
        h2: "Les étapes d'un audit",
        p: ["La démarche suit un déroulé simple :"],
        items: [
          "Diagnostic préalable : objectifs, périmètre, type et catégorie de l'établissement.",
          "Évaluation des standards : inspection des espaces, équipements et services.",
          "Vérification des procédures : accueil, check-in et check-out, housekeeping, restauration, hygiène et sécurité.",
          "Identification des non-conformités et hiérarchisation selon leur impact.",
          "Remise d'un rapport détaillé, avec constats factuels et preuves.",
          "Plan d'action correctif et accompagnement de la mise en œuvre.",
        ],
      },
      {
        h2: "Audit et visite mystère : deux outils complémentaires",
        p: [
          "L'audit examine l'établissement de manière déclarée, avec accès aux espaces et aux procédures. La [visite mystère](/services/visite-mystere) observe le parcours réel d'un client, sans que les équipes sachent qu'elles sont évaluées. Les deux regards se complètent, voir [la différence entre audit hôtelier et visite mystère](/blog/difference-audit-hotelier-visite-mystere).",
        ],
      },
      {
        h2: "Conformité réglementaire",
        p: [
          "L'audit peut intégrer une lecture des exigences de la [loi 80-14](/loi-80-14) et de ses textes d'application. Il s'agit d'une évaluation de conseil : elle ne remplace pas le contrôle de l'administration et ne vaut ni certification ni décision de classement.",
          CITIES,
        ],
      },
      {
        h2: "Ce que vous recevez",
        p: [
          "Un [rapport de conformité](/services/rapport-conformite) lisible, un [plan d'action correctif](/services/plan-action) priorisé et, si vous le souhaitez, une [montée en compétence des équipes](/services/formation). Notre [méthodologie](/methodologie) est présentée en détail.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien de temps dure un audit hôtelier ?",
        a: "La durée dépend de la taille de l'établissement et du périmètre retenu. Elle est précisée après un premier échange, sans engagement.",
      },
      {
        q: "L'audit garantit-il le classement ?",
        a: "Non. L'audit prépare l'établissement et identifie les écarts, mais le classement relève de l'administration compétente.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Blog articles                                                        */
/* ------------------------------------------------------------------ */

export const ARTICLES = [
  {
    slug: "loi-80-14-maroc-guide-etablissements-touristiques",
    title: "Loi 80-14 au Maroc : guide complet pour les établissements touristiques",
    seoTitle: "Loi 80-14 Maroc : guide pour les établissements touristiques",
    description:
      "Loi 80-14 au Maroc : champ d'application, textes d'application, obligations des exploitants et points de vigilance pour les établissements touristiques.",
    category: "Réglementation",
    readMinutes: 5,
    related: ["loi", "classement", "article:obligations-reglementaires-hebergement-touristique"],
    sections: [
      {
        h2: "Ce que couvre la loi 80-14",
        p: [
          "La loi n° 80-14 relative aux établissements touristiques et aux autres formes d'hébergement touristique a été promulguée par le dahir n° 1-15-108 du 18 chaoual 1436 (4 août 2015). Son article premier précise que les établissements touristiques comprennent les établissements d'hébergement touristique et les restaurants touristiques.",
          "Les établissements d'hébergement touristique regroupent plusieurs types répondant aux définitions de la loi, parmi lesquels l'hôtel. Les seuils, par exemple la capacité minimale, sont fixés par voie réglementaire.",
        ],
      },
      {
        h2: "La loi et ses textes d'application",
        p: ["Il faut distinguer la loi elle-même de ses textes d'application, qui en précisent les modalités :"],
        items: [
          "Le décret n° 2-23-441 du 13 juillet 2023, pris pour l'application de certaines dispositions de la loi.",
          "Les arrêtés conjoints n° 986-24 (normes minimales), n° 987-24 (modèles de documents pour les restaurants touristiques) et n° 835-24 (modèles de documents pour le classement des établissements d'hébergement), publiés au Bulletin officiel n° 7407 bis du 27 mai 2025.",
          "Le décret n° 2-22-867 approuvant le règlement général de construction des établissements d'hébergement touristique, publié au Bulletin officiel n° 7462 bis du 4 décembre 2025.",
        ],
      },
      {
        h2: "Ce que cela implique pour un exploitant",
        p: [
          "Concrètement, un exploitant doit connaître la catégorie visée, les normes minimales applicables à son type d'établissement et les documents administratifs à produire. Les textes évoluent : la version en vigueur doit être vérifiée régulièrement sur le Bulletin officiel et le site du ministère.",
          "Un diagnostic de conformité permet de savoir où vous en êtes avant toute démarche. Notre page dédiée à la [loi 80-14 au Maroc](/loi-80-14) détaille le cadre, et notre [audit hôtelier](/audit-hotelier-maroc) aide à mesurer l'écart.",
        ],
      },
    ],
    faq: [
      {
        q: "La loi 80-14 concerne-t-elle les restaurants ?",
        a: "Oui, son article premier inclut les restaurants touristiques parmi les établissements touristiques.",
      },
      {
        q: "Où vérifier le texte en vigueur ?",
        a: "Sur le Bulletin officiel et sur le site du ministère chargé du tourisme, qui publient les textes à jour.",
      },
    ],
  },
  {
    slug: "comment-obtenir-le-classement-hotel-maroc",
    title: "Comment obtenir le classement d'un hôtel au Maroc ?",
    seoTitle: "Comment obtenir le classement d'un hôtel au Maroc ?",
    description:
      "Comment obtenir le classement hôtelier au Maroc : textes de référence, documents administratifs, préparation de l'établissement et rôle d'un cabinet de conseil.",
    category: "Classement",
    readMinutes: 4,
    related: ["classement", "accompagnement", "article:preparer-dossier-de-classement-hotelier"],
    sections: [
      {
        h2: "Le classement est prononcé par l'administration",
        p: [
          "Le classement d'un établissement d'hébergement touristique est encadré par la loi 80-14 et ses textes d'application. C'est l'administration qui l'accorde : aucun cabinet ne peut le délivrer ni le garantir.",
        ],
      },
      {
        h2: "Les documents administratifs",
        p: [
          "L'arrêté conjoint n° 835-24 fixe les modèles des documents administratifs relatifs au classement des établissements d'hébergement touristique. Parmi eux figurent la demande de classement provisoire et d'autorisation d'exploitation et la décision de classement provisoire. Ces modèles sont publiés au Bulletin officiel n° 7407 bis du 27 mai 2025.",
        ],
      },
      {
        h2: "Les normes à respecter",
        p: [
          "Les normes minimales dimensionnelles, fonctionnelles et d'équipement figurent dans les annexes de l'arrêté conjoint n° 986-24. Avant toute démarche, comparez votre établissement à ces annexes pour votre type et votre catégorie.",
        ],
      },
      {
        h2: "Se préparer avec un diagnostic",
        p: [
          "Un [audit hôtelier](/audit-hotelier-maroc) identifie les écarts, puis un [plan d'action](/services/plan-action) les corrige. L'[accompagnement](/services/accompagnement) peut couvrir la préparation du dossier, la formation des équipes et le suivi. Pour une vue d'ensemble, consultez notre guide du [classement hôtelier au Maroc](/classement-hotelier-maroc).",
        ],
      },
    ],
    faq: [
      {
        q: "Un cabinet de conseil peut-il obtenir le classement à ma place ?",
        a: "Non. Un cabinet prépare et conseille, mais la décision de classement relève de l'administration.",
      },
    ],
  },
  {
    slug: "criteres-classement-hotel-4-etoiles-maroc",
    title: "Quels sont les critères de classement d'un hôtel 4 étoiles ?",
    seoTitle: "Critères de classement d'un hôtel 4 étoiles au Maroc",
    description:
      "Critères de classement d'un hôtel 4 étoiles au Maroc : où trouver les normes officielles, comment elles sont organisées et comment comparer votre hôtel.",
    category: "Classement",
    readMinutes: 4,
    related: ["classement", "audit", "article:normes-de-classement-hotelier-maroc"],
    sections: [
      {
        h2: "Les critères officiels se trouvent dans les annexes",
        p: [
          "Les critères applicables à chaque catégorie, y compris les hôtels 4 étoiles, sont fixés par les annexes de l'arrêté conjoint n° 986-24, publié au Bulletin officiel n° 7407 bis du 27 mai 2025. Nous ne les reproduisons pas ici : la valeur de chaque exigence doit être lue dans le texte officiel pour éviter toute erreur.",
        ],
      },
      {
        h2: "Comment les exigences sont organisées",
        p: [
          "Les normes distinguent les exigences dimensionnelles et d'équipement, qui portent sur les espaces et les installations, et les exigences fonctionnelles, qui portent sur le service rendu : réservation, accueil, chambres, restauration, propreté, sécurité.",
          "Plus la catégorie visée est élevée, plus l'exigence est étendue : l'écart entre catégories se constate dans les annexes.",
        ],
      },
      {
        h2: "Comparer votre hôtel aux exigences",
        p: [
          "Un [audit hôtelier](/audit-hotelier-maroc) compare votre établissement à la catégorie visée, liste les non-conformités et propose un plan d'action. C'est la méthode la plus fiable pour savoir si un hôtel est proche ou éloigné de la catégorie qu'il vise. Voir aussi notre guide du [classement hôtelier](/classement-hotelier-maroc).",
        ],
      },
    ],
    faq: [
      {
        q: "Où trouver la liste officielle des critères ?",
        a: "Dans les annexes de l'arrêté conjoint n° 986-24 (Bulletin officiel n° 7407 bis du 27 mai 2025) et sur le site du ministère chargé du tourisme.",
      },
    ],
  },
  {
    slug: "preparer-hotel-visite-mystere",
    title: "Comment préparer son hôtel à une visite mystère ?",
    seoTitle: "Préparer son hôtel à une visite mystère : méthode et conseils",
    description:
      "Comment préparer son hôtel à une visite mystère : parcours client, accueil, chambres, restauration, propreté et formation des équipes. Méthode et bonnes pratiques.",
    category: "Visite mystère",
    readMinutes: 5,
    related: ["visite", "formation", "article:difference-audit-hotelier-visite-mystere"],
    sections: [
      {
        h2: "Le principe : un parcours client réel",
        p: [
          "Une visite mystère observe l'établissement comme un client, sans que les équipes sachent qu'elles sont évaluées. On ne peut donc pas la préparer en changeant ses habitudes pour un jour : on la prépare en rendant le bon service, chaque jour, constant.",
        ],
      },
      {
        h2: "Les moments clés du parcours",
        p: ["Voici les points qui comptent le plus dans un parcours client hôtelier :"],
        items: [
          "Réservation et communication : rapidité, clarté et exactitude des informations.",
          "Accueil et check-in : disponibilité, présentation du séjour, fluidité.",
          "Chambre : propreté, état général, fonctionnement des équipements.",
          "Restauration et services : qualité, délais, cohérence avec ce qui est annoncé.",
          "Check-out : clarté de la facture, prise de congé.",
        ],
      },
      {
        h2: "Ce qu'il faut mettre en place",
        p: [
          "Des procédures écrites et connues de tous, une supervision régulière de la propreté et de l'entretien, et une [formation du personnel](/services/formation) aux standards de service. Un contrôle interne régulier permet de repérer les écarts avant qu'un client ne les rencontre.",
          "La [visite mystère MONCLASSEMENT](/services/visite-mystere) restitue ses constats dans un rapport, suivi d'un [plan d'action](/services/plan-action). Nos grilles internes restent confidentielles ; elles ne constituent ni une certification ni un classement officiel.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on prévenir les équipes d'une visite mystère ?",
        a: "Le principe repose sur l'observation d'un service réel : informer les équipes du jour exact fausserait le résultat. La préparation passe par l'amélioration continue.",
      },
      {
        q: "Une visite mystère donne-t-elle un classement ?",
        a: "Non. C'est un outil d'évaluation et de progrès, distinct du classement officiel prononcé par l'administration.",
      },
    ],
  },
  {
    slug: "normes-de-classement-hotelier-maroc",
    title: "Les normes de classement hôtelier au Maroc",
    seoTitle: "Normes de classement hôtelier au Maroc : le cadre officiel",
    description:
      "Normes de classement hôtelier au Maroc : loi 80-14, décret 2-23-441, arrêtés conjoints 986-24 et 835-24, règlement général de construction. Le cadre en un coup d'œil.",
    category: "Classement",
    readMinutes: 4,
    related: ["classement", "loi", "article:criteres-classement-hotel-4-etoiles-maroc"],
    sections: [
      {
        h2: "Quatre niveaux de textes",
        p: ["Pour s'y retrouver, il est utile de distinguer les niveaux de textes :"],
        items: [
          "La loi n° 80-14 (dahir n° 1-15-108 du 4 août 2015) fixe le cadre général.",
          "Le décret n° 2-23-441 du 13 juillet 2023 précise l'application de certaines dispositions.",
          "Les arrêtés conjoints n° 986-24 (normes minimales en annexes), n° 835-24 et n° 987-24 (modèles de documents), publiés au Bulletin officiel n° 7407 bis du 27 mai 2025.",
          "Le décret n° 2-22-867 sur le règlement général de construction, publié au Bulletin officiel n° 7462 bis du 4 décembre 2025.",
        ],
      },
      {
        h2: "Normes fonctionnelles et normes de construction",
        p: [
          "Les normes minimales de classement (dimensionnelles, fonctionnelles, d'équipement) ne se confondent pas avec le règlement général de construction. Ce dernier porte sur la construction, la transformation ou l'extension d'un établissement, et ne s'applique pas aux établissements autorisés et en exploitation avant sa publication, sauf transformation ou extension.",
        ],
      },
      {
        h2: "Rester à jour",
        p: [
          "Les textes peuvent évoluer. Vérifiez toujours la version en vigueur sur le Bulletin officiel. Pour mesurer votre situation, un [audit de conformité](/services/rapport-conformite) est un bon point de départ, et la page [loi 80-14](/loi-80-14) rassemble le cadre.",
        ],
      },
    ],
    faq: [
      {
        q: "Les normes de classement et le règlement de construction sont-ils le même texte ?",
        a: "Non. Les normes minimales figurent dans l'arrêté conjoint n° 986-24 ; le règlement général de construction est approuvé par le décret n° 2-22-867.",
      },
    ],
  },
  {
    slug: "difference-audit-hotelier-visite-mystere",
    title: "Quelle différence entre audit hôtelier et visite mystère ?",
    seoTitle: "Audit hôtelier ou visite mystère : quelle différence ?",
    description:
      "Audit hôtelier ou visite mystère : objectifs, méthode, livrables et cas d'usage. Comprenez quelle évaluation choisir et comment les combiner pour progresser.",
    category: "Audit",
    readMinutes: 4,
    related: ["audit", "visite", "article:pourquoi-realiser-un-audit-qualite-hotel"],
    sections: [
      {
        h2: "L'audit hôtelier : un examen déclaré",
        p: [
          "L'[audit hôtelier](/audit-hotelier-maroc) est réalisé avec l'accord de l'établissement. L'auditeur accède aux espaces, aux équipements et aux procédures, vérifie la conformité aux standards visés et documente les écarts.",
        ],
      },
      {
        h2: "La visite mystère : un regard client",
        p: [
          "La [visite mystère](/services/visite-mystere) reconstitue un parcours client réel : réservation, accueil, séjour, restauration, départ. Elle mesure ce que vit un client, pas ce que prévoit la procédure.",
        ],
      },
      {
        h2: "Comment choisir",
        items: [
          "Vous préparez un classement ou un contrôle : commencez par un audit.",
          "Vous voulez mesurer l'expérience client réelle : choisissez une visite mystère.",
          "Vous voulez progresser durablement : combinez les deux, puis suivez un plan d'action.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on faire un audit et une visite mystère la même année ?",
        a: "Oui, les deux démarches se complètent : l'audit vérifie la conformité, la visite mystère mesure le service réellement vécu.",
      },
    ],
  },
  {
    slug: "ameliorer-qualite-de-service-hotel",
    title: "Comment améliorer la qualité de service dans un hôtel ?",
    seoTitle: "Améliorer la qualité de service dans un hôtel : 6 leviers",
    description:
      "Comment améliorer la qualité de service dans un hôtel : standards écrits, formation, contrôle de la propreté, suivi de la satisfaction client et plan d'action.",
    category: "Qualité",
    readMinutes: 5,
    related: ["formation", "plan", "article:preparer-hotel-visite-mystere"],
    sections: [
      {
        h2: "Partir de constats, pas d'impressions",
        p: [
          "Une amélioration durable commence par un diagnostic objectif : [audit hôtelier](/audit-hotelier-maroc) ou [visite mystère](/services/visite-mystere). Sans mesure, on corrige ce qu'on croit voir, pas ce que le client vit.",
        ],
      },
      {
        h2: "Six leviers concrets",
        items: [
          "Standards de service écrits : accueil, check-in et check-out, réponse aux demandes.",
          "Formation du personnel de réception, d'étage et de restauration.",
          "Contrôle de la propreté des chambres et des parties communes.",
          "Suivi régulier de la satisfaction client et des avis.",
          "Maintenance préventive des équipements.",
          "Un plan d'action avec responsables et dates.",
        ],
      },
      {
        h2: "Faire durer l'effort",
        p: [
          "Les progrès s'éteignent sans suivi. Un [plan d'action correctif](/services/plan-action) priorisé, une [formation](/services/formation) régulière et un contrôle périodique installent de nouvelles habitudes.",
        ],
      },
    ],
    faq: [
      {
        q: "Par quoi commencer ?",
        a: "Par un diagnostic : il hiérarchise les écarts et évite de disperser l'effort sur des sujets secondaires.",
      },
    ],
  },
  {
    slug: "obligations-reglementaires-hebergement-touristique",
    title: "Les obligations réglementaires des établissements d'hébergement touristique",
    seoTitle: "Obligations réglementaires des hébergements touristiques au Maroc",
    description:
      "Obligations réglementaires des établissements d'hébergement touristique au Maroc : loi 80-14, normes minimales, documents administratifs et règlement de construction.",
    category: "Réglementation",
    readMinutes: 4,
    related: ["loi", "audit", "article:loi-80-14-maroc-guide-etablissements-touristiques"],
    sections: [
      {
        h2: "Les sources des obligations",
        p: [
          "Les obligations d'un exploitant découlent de la loi n° 80-14 et de ses textes d'application. Elles portent notamment sur le respect des normes minimales de la catégorie et sur les démarches administratives liées au classement et à l'autorisation d'exploitation.",
        ],
      },
      {
        h2: "Ce que disent les textes publiés",
        items: [
          "Normes minimales dimensionnelles, fonctionnelles et d'équipement : annexes de l'arrêté n° 986-24.",
          "Modèles de documents administratifs de classement : arrêté n° 835-24.",
          "Règlement général de construction : décret n° 2-22-867, avec une application particulière aux établissements déjà en exploitation, détaillée dans le texte.",
        ],
      },
      {
        h2: "Rester en conformité dans le temps",
        p: [
          "Les textes évoluent et leur application demande une lecture attentive. Un [audit de conformité](/services/rapport-conformite) régulier permet de repérer les écarts, et un [accompagnement](/services/accompagnement) aide à structurer les démarches. Aucune lecture de ce guide ne remplace les textes officiels ni un conseil juridique.",
        ],
      },
    ],
    faq: [
      {
        q: "Ces obligations sont-elles identiques pour tous les établissements ?",
        a: "Non, elles dépendent du type d'établissement, de la catégorie et de la situation de l'exploitant. Reportez-vous aux textes officiels.",
      },
    ],
  },
  {
    slug: "preparer-dossier-de-classement-hotelier",
    title: "Comment préparer un dossier de classement hôtelier ?",
    seoTitle: "Préparer un dossier de classement hôtelier au Maroc",
    description:
      "Comment préparer un dossier de classement hôtelier au Maroc : documents officiels, diagnostic préalable, plan d'action et préparation des équipes.",
    category: "Classement",
    readMinutes: 4,
    related: ["classement", "accompagnement", "article:comment-obtenir-le-classement-hotel-maroc"],
    sections: [
      {
        h2: "Partir des modèles officiels",
        p: [
          "L'arrêté n° 835-24 publie les modèles des documents administratifs relatifs au classement des établissements d'hébergement touristique, dont la demande de classement provisoire et d'autorisation d'exploitation. Utilisez toujours la version publiée au Bulletin officiel n° 7407 bis du 27 mai 2025.",
        ],
      },
      {
        h2: "Un dossier solide en cinq étapes",
        items: [
          "Identifier le type d'établissement et la catégorie visée.",
          "Comparer l'existant aux annexes de l'arrêté n° 986-24.",
          "Corriger les écarts via un plan d'action daté.",
          "Rassembler les pièces administratives requises par les textes.",
          "Préparer les équipes aux standards de service.",
        ],
      },
      {
        h2: "Se faire accompagner",
        p: [
          "Un [accompagnement au classement](/services/accompagnement) apporte méthode et rigueur, de la lecture des textes au suivi des actions. Pour comprendre l'ensemble de la démarche, voir notre guide du [classement hôtelier au Maroc](/classement-hotelier-maroc). Le contenu du dossier lui-même doit toujours être validé selon les textes en vigueur.",
        ],
      },
    ],
    faq: [
      {
        q: "Où trouver les formulaires officiels ?",
        a: "Les modèles sont publiés au Bulletin officiel et sur le site du ministère chargé du tourisme (arrêté n° 835-24).",
      },
    ],
  },
  {
    slug: "pourquoi-realiser-un-audit-qualite-hotel",
    title: "Pourquoi réaliser un audit qualité dans un hôtel ?",
    seoTitle: "Pourquoi réaliser un audit qualité dans un hôtel ?",
    description:
      "Pourquoi réaliser un audit qualité dans un hôtel : mesurer les écarts, préparer un classement, améliorer l'expérience client et piloter un plan d'action.",
    category: "Audit",
    readMinutes: 4,
    related: ["audit", "plan", "article:ameliorer-qualite-de-service-hotel"],
    sections: [
      {
        h2: "Voir l'établissement tel qu'il est",
        p: [
          "Au quotidien, les équipes ne voient plus certains défauts. Un audit extérieur apporte un regard neutre, factuel et documenté sur la qualité de service, l'état des installations et la conformité.",
        ],
      },
      {
        h2: "Quatre bénéfices concrets",
        items: [
          "Mesurer l'écart avec les standards visés.",
          "Préparer un classement ou son maintien.",
          "Améliorer l'expérience client et les avis en ligne.",
          "Disposer d'un plan d'action priorisé et suivi.",
        ],
      },
      {
        h2: "Quand le faire ?",
        p: [
          "Avant une démarche de classement, après des travaux, lors d'un changement de direction ou régulièrement, pour suivre la progression. Découvrez notre [audit hôtelier](/audit-hotelier-maroc) et notre [méthodologie](/methodologie), ou [contactez-nous](/contact) pour en parler.",
        ],
      },
    ],
    faq: [
      {
        q: "Un audit qualité est-il obligatoire ?",
        a: "Les obligations dépendent des textes applicables à votre établissement. Un audit de conseil est un choix de gestion, utile pour progresser et se préparer.",
      },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug) || null;
export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug) || null;
