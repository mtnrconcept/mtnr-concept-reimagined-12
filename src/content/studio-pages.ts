export type EditorialSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  table?: { headers: string[]; rows: string[][] };
  links?: { href: string; label: string }[];
};

export type EditorialPage = {
  path: string;
  category: "service" | "guide" | "studio" | "help";
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: EditorialSection[];
  faqs?: { question: string; answer: string }[];
  related: string[];
  sources?: { label: string; href: string }[];
  serviceType?: string;
  readingTime?: string;
};

export const editorialPages: EditorialPage[] = [
  {
    path: "/enregistrement",
    category: "service",
    title: "Enregistrement en studio à Genève",
    seoTitle: "Enregistrement voix et instruments à Genève | MTNR",
    description: "Prépare ton enregistrement de voix ou d’instrument chez MTNR, pour les artistes de Genève et de France voisine : projet, prises et demande de session.",
    eyebrow: "LA PREMIÈRE PRISE / ENREGISTREMENT",
    intro: "Tu as un texte, une instrumentale ou un morceau à faire exister. L’enregistrement donne une forme à cette intention : une voix qui tient sa place, un instrument qui respire, une interprétation que tu reconnais. À Genève, MTNR accompagne aussi les artistes de France voisine, avec une première question simple : qu’est-ce que tu veux faire entendre ?",
    serviceType: "Enregistrement audio",
    sections: [
      {
        id: "definir-la-session",
        title: "Un objectif clair pour le temps en cabine",
        paragraphs: [
          "Une session peut servir à poser une voix principale, reprendre un refrain, enregistrer des harmonies ou capturer une partie instrumentale. Préciser cet objectif permet de préparer les bonnes ressources et d’éviter de découvrir, au moment de commencer, qu’il manque la bonne version du morceau.",
          "Si tu hésites encore entre plusieurs façons d’interpréter un passage, dis-le. Chercher une intention et enregistrer une version déjà répétée demandent une organisation différente. Un essai peut aussi t’aider à décider ce qui mérite d’être poursuivi avant de programmer la suite du projet.",
        ],
      },
      {
        id: "apporter-les-bonnes-bases",
        title: "Ce qui nous aide à comprendre ton morceau",
        paragraphs: [
          "Un lien d’écoute, même imparfait, donne un point de départ concret. Ajoute ce que tu apprécies déjà dans cette version et ce que tu souhaites changer. Dire « je veux conserver l’énergie du couplet, mais trouver un refrain plus posé » ouvre une discussion plus précise qu’une longue liste d’adjectifs.",
        ],
        bullets: [
          "Le texte ou le déroulé du morceau, avec les passages à travailler.",
          "La bonne instrumentale ou les fichiers existants, clairement nommés.",
          "Une ou deux références, en expliquant ce qu’elles illustrent pour toi.",
          "Le nombre de morceaux, les personnes concernées et la date que tu envisages.",
          "Les besoins particuliers : instrument à apporter, accompagnant ou plusieurs interprètes, à préciser avant la session.",
        ],
        links: [{ href: "/guides/preparer-session-enregistrement", label: "La checklist pour préparer ta session" }],
      },
      {
        id: "choisir-les-prises",
        title: "Écouter ce que raconte chaque prise",
        paragraphs: [
          "Une interprétation se juge aussi sur son intention. Pendant la préparation, repère les mots que tu veux mettre en avant, les respirations qui comptent et les endroits où l’énergie doit changer. Ces indications donnent une direction au travail technique et évitent de rechercher une perfection abstraite.",
          "Tu peux préparer un ordre de priorité : d’abord la voix principale, ensuite les doubles indispensables, puis les détails si le cadre convenu le permet. Garde également une trace des prises que tu préfères. Une remarque simple, liée à un passage précis, aide à retrouver le choix artistique au moment de poursuivre le morceau.",
        ],
      },
      {
        id: "prevoir-la-suite",
        title: "Penser au morceau après l’enregistrement",
        paragraphs: [
          "Avant de conclure la demande, précise ce que tu souhaites récupérer et comment tu comptes poursuivre le projet. Tu peux avoir besoin de pistes pour un autre intervenant, d’un travail de mixage chez MTNR ou d’un accompagnement plus large. Les livrables et les prestations retenues sont à convenir ensemble.",
          "Si le texte, l’arrangement ou l’instrumentale doivent encore évoluer, la production musicale peut faire partie de la discussion. Si les prises existent déjà et que tu cherches leur équilibre dans le morceau, consulte plutôt la page mixage pour préparer les éléments utiles à cette étape.",
        ],
        links: [{ href: "/mixage", label: "Préparer le mixage du morceau" }, { href: "/production-musicale", label: "Développer une idée avec la production musicale" }],
      },
      {
        id: "demander-une-session",
        title: "Raconte-nous ce que tu veux enregistrer",
        paragraphs: [
          "Le formulaire de session te permet d’indiquer la prestation, une durée estimée, le nombre de morceaux et les grandes lignes du projet. Il prépare un brouillon dans ton application e-mail : tu le relis puis tu l’envoies. Le studio échange ensuite avec toi sur la disponibilité, le tarif et les modalités. Aucun créneau n’est confirmé par le formulaire seul.",
        ],
        links: [{ href: "/book", label: "Préparer ma demande d’enregistrement" }],
      },
    ],
    faqs: [
      { question: "Puis-je préparer une première session sans connaître le vocabulaire technique ?", answer: "Oui. Décris ce que tu veux enregistrer, ce que tu as déjà et ce que tu veux entendre dans le résultat. Une référence ou une maquette peut compléter tes mots. Les besoins techniques se précisent lors de l’échange avec le studio." },
      { question: "Le mixage est-il automatiquement compris ?", answer: "Le tarif horaire d’enregistrement et le forfait de quatre heures ne comprennent pas le mixage ni le mastering. Le forfait Single les inclut pour un titre dans le périmètre annoncé sur la page Tarifs. Tu peux préciser les étapes souhaitées dans ta demande." },
    ],
    related: ["/guides/preparer-session-enregistrement", "/mixage", "/tarifs-studio", "/book"],
  },
  {
    path: "/mixage",
    category: "service",
    title: "Mixage audio : chaque piste à sa place",
    seoTitle: "Mixage audio à Genève · MTNR Studio",
    description: "Donne une direction au mixage de ton morceau avec MTNR : pistes, références, retours et livrables à préparer pour ton projet à Genève ou en France voisine.",
    eyebrow: "CHAQUE PISTE COMPTE / MIXAGE",
    intro: "Tu as enregistré ton morceau, mais certains éléments se disputent la place : la voix se perd, le refrain manque de contraste ou les détails que tu aimais ont disparu. Le mixage travaille les relations entre les pistes pour rendre l’ensemble lisible et soutenir ce que tu veux transmettre. Chez MTNR, studio à Genève, ce travail part de ton morceau et de ta direction artistique.",
    serviceType: "Mixage audio",
    sections: [
      {
        id: "dire-ce-qui-compte",
        title: "Commencer par les choix qui comptent",
        paragraphs: [
          "Explique quel élément porte le morceau. Une voix très proche, une basse qui mène le rythme ou une guitare laissée volontairement rugueuse ne conduisent pas aux mêmes décisions. Tu peux aussi désigner une transition à souligner, un silence à respecter ou un effet qui appartient déjà à l’identité du titre.",
          "Le mixage peut porter sur l’équilibre des niveaux, la dynamique, la place dans la stéréo et les effets. Ces outils servent une intention musicale. Pour préparer l’échange, décris ce qui te plaît dans ta version actuelle avant de dresser la liste des problèmes : cela aide à conserver ses points forts.",
        ],
      },
      {
        id: "organiser-les-pistes",
        title: "Préparer un dossier que l’on peut comprendre",
        paragraphs: [
          "Présente le nombre de titres, l’état des prises et ce qui reste éventuellement à décider. Des pistes déjà choisies, des prises alternatives ou un morceau encore en construction correspondent à des besoins différents. Signale les corrections souhaitées avant de demander une estimation.",
          "Un export d’écoute du morceau est utile, même si tu n’en es pas satisfait. Il montre l’arrangement, les effets que tu avais en tête et les choix à préserver. Joins un court document qui relie les noms des fichiers à leur rôle : voix principale, doubles, harmonies, éléments rythmiques ou instruments.",
        ],
        links: [{ href: "/guides/exporter-pistes-mixage", label: "Préparer les exports pour le mixage" }],
      },
      {
        id: "utiliser-les-references",
        title: "Choisir des références qui expliquent quelque chose",
        paragraphs: [
          "Deux références commentées donnent souvent une meilleure direction qu’une playlist sans explication. Tu peux chercher la proximité d’une voix dans un titre et l’espace du refrain dans un autre. Indique les passages concernés et ce que tu aimerais retrouver dans ton propre univers.",
          "Le tableau ci-dessous peut t’aider à transformer une impression en une demande exploitable. Il propose une manière de formuler tes retours, sans imposer un vocabulaire technique.",
        ],
        table: {
          headers: ["Ton impression", "Une précision utile"],
          rows: [
            ["La voix disparaît", "À l’entrée du refrain, je comprends moins les derniers mots."],
            ["Je veux plus d’espace", "J’aimerais ouvrir les chœurs tout en gardant la voix principale proche."],
            ["Le morceau manque d’élan", "La transition à 1 min 12 devrait préparer davantage le refrain."],
          ],
        },
      },
      {
        id: "organiser-les-retours",
        title: "Faire des retours cohérents",
        paragraphs: [
          "Rassemble tes remarques dans un seul message avec le nom exact de la version écoutée. Pour chaque point, note le passage et le changement recherché. Si plusieurs personnes décident du résultat, mets d’abord leurs avis en commun : le studio reçoit ainsi une direction partagée.",
          "Distingue une correction du mix d’un changement de morceau. Remplacer une voix, ajouter un couplet ou changer d’instrumentale modifie les éléments de départ. Le périmètre, les révisions et les éventuelles évolutions sont donc à clarifier pendant l’échange, ainsi que les versions de sortie souhaitées.",
        ],
      },
      {
        id: "passer-a-la-suite",
        title: "Prévoir la validation et le mastering",
        paragraphs: [
          "Lorsque le mix correspond à ton intention, le mastering peut préparer la finalisation du projet. Tu peux annoncer cette étape dès ta demande, particulièrement pour plusieurs morceaux destinés au même EP. Les modalités de livraison, le calendrier et le tarif sont convenus avec le studio selon les besoins présentés.",
          "Pour commencer, indique le nombre de morceaux, joins une écoute et résume tes priorités. Le formulaire ouvre un brouillon d’e-mail que tu envoies toi-même. Cette première demande permet de discuter du travail à prévoir et ne vaut pas confirmation de prestation.",
        ],
        links: [{ href: "/mastering", label: "Découvrir l’étape de mastering" }, { href: "/book", label: "Présenter mon projet de mixage" }],
      },
    ],
    related: ["/guides/exporter-pistes-mixage", "/guides/difference-mixage-mastering", "/mastering", "/tarifs-studio"],
  },
  {
    path: "/mastering",
    category: "service",
    title: "Mastering audio pour tes singles et EP",
    seoTitle: "Mastering audio à Genève · MTNR Studio",
    description: "Prépare le mastering de ton single ou de ton EP avec MTNR : mix validé, cohérence du projet, usages et fichiers à prévoir avant la sortie de ta musique.",
    eyebrow: "LE DERNIER GESTE / MASTERING",
    intro: "Ton mix est choisi et tu te rapproches de la sortie. Le mastering apporte un regard sur le morceau dans son ensemble : son équilibre, sa dynamique, sa cohérence et les usages auxquels tu le destines. Pour un single comme pour un EP, une demande précise aide à préparer cette dernière étape avec MTNR, studio musical à Genève.",
    serviceType: "Mastering audio",
    sections: [
      {
        id: "partir-du-bon-mix",
        title: "Identifier la version que tu veux finaliser",
        paragraphs: [
          "Avant l’envoi, choisis le mix à travailler avec toutes les personnes qui participent à la décision. Donne-lui un nom sans ambiguïté et conserve une copie. Si tu envoies plusieurs versions, explique ce qui les distingue et laquelle sert de référence pour la demande.",
          "Il est utile de signaler ce qui reste ouvert. Une voix encore à remplacer, un instrument à retirer ou un refrain à réarranger mérite d’être discuté avant la finalisation. La page consacrée à la différence entre mixage et mastering t’aide à situer ce besoin et à préparer la bonne étape.",
        ],
        links: [{ href: "/guides/difference-mixage-mastering", label: "Situer ton projet entre mixage et mastering" }],
      },
      {
        id: "preciser-la-destination",
        title: "Dire où et comment tu comptes sortir le morceau",
        paragraphs: [
          "Présente ton projet de diffusion : un single, plusieurs titres réunis, une vidéo ou d’autres usages envisagés. Les fichiers et versions nécessaires se déterminent en fonction de cette destination. Si un distributeur ou un partenaire t’a transmis des consignes, partage-les avec le studio plutôt que de les interpréter seul.",
          "Le volume est un élément de l’écoute parmi d’autres. Dans ton brief, indique aussi ce que tu veux préserver : une montée progressive, des attaques franches, un passage intime ou une texture volontairement dense. Ces repères artistiques rendent la discussion plus utile qu’un chiffre choisi sans contexte.",
        ],
      },
      {
        id: "coherence-ep",
        title: "Donner une continuité à un EP",
        paragraphs: [
          "Si plusieurs morceaux appartiennent au même projet, présente-les ensemble avec l’ordre envisagé. Précise les contrastes voulus : un titre peut être plus calme, plus dépouillé ou plus sombre que les autres. La cohérence du projet doit pouvoir tenir compte de ces différences.",
          "Prépare une note par morceau, puis une phrase sur l’ensemble : ce qui ouvre le disque, le moment central et la sensation recherchée à la fin. Ajoute les transitions particulières ou les silences auxquels tu tiens. Tu donnes ainsi une lecture du projet qui dépasse une simple collection de fichiers.",
        ],
      },
      {
        id: "preparer-la-demande",
        title: "Les éléments à réunir pour le premier échange",
        bullets: [
          "Le nombre de titres, leurs noms provisoires ou définitifs et la durée du projet.",
          "Le mix sélectionné pour chaque morceau, avec des versions clairement identifiées.",
          "Une description du résultat recherché et les points que tu veux préserver.",
          "Les usages prévus et les éventuelles exigences du distributeur.",
          "La date de sortie envisagée, les personnes qui valident et leurs disponibilités pour écouter.",
        ],
        paragraphs: [
          "Le studio précise avec toi les paramètres de fichiers et les livrables adaptés. Cette discussion sert aussi à distinguer les échéances souhaitées des délais qui peuvent effectivement être retenus pour la prestation.",
        ],
      },
      {
        id: "validation-et-sortie",
        title: "Garder un temps pour la validation",
        paragraphs: [
          "Prévois un moment d’écoute avant la remise à ton distributeur. Vérifie les noms de fichiers, l’ordre des titres et la correspondance entre les versions reçues et celles attendues. Centralise tes remarques pour que la validation reste claire et évite de mélanger une ancienne version avec la dernière livraison.",
          "Tu peux présenter ton besoin dans la demande de session et signaler une urgence si elle existe. Le formulaire prépare un brouillon d’e-mail ; les disponibilités, le tarif, les retours et la livraison se confirment ensuite avec le studio. Tu peux également consulter notre guide de préparation d’une sortie pour organiser les autres éléments du projet.",
        ],
        links: [{ href: "/book", label: "Préparer ma demande de mastering" }, { href: "/guides/preparer-sortie-single-ep", label: "Organiser la sortie d’un single ou d’un EP" }],
      },
    ],
    related: ["/mixage", "/guides/difference-mixage-mastering", "/guides/preparer-sortie-single-ep", "/tarifs-studio"],
  },
  {
    path: "/production-musicale",
    category: "service",
    title: "Production musicale à Genève",
    seoTitle: "Production musicale à Genève · MTNR Concept",
    description: "Composition, arrangement, instrumentales et direction artistique : présente ton idée à MTNR et prépare un accompagnement adapté à ton projet musical.",
    eyebrow: "TON UNIVERS SONORE / PRODUCTION",
    intro: "Une mélodie enregistrée sur ton téléphone, quelques lignes ou un morceau presque terminé peuvent devenir le point de départ d’une production. À Genève, MTNR propose composition, arrangement, création d’instrumentales et accompagnement artistique. L’enjeu est de comprendre ce que ton projet doit raconter, puis de préciser le travail qui peut lui donner sa forme.",
    serviceType: "Production musicale",
    sections: [
      {
        id: "situer-le-point-de-depart",
        title: "Partir de ce qui existe déjà",
        paragraphs: [
          "Commence par montrer la matière disponible. Une démo contient souvent des choix importants : le rythme d’une phrase, une couleur, une structure ou une manière d’interpréter. Explique ce que tu veux garder et ce qui te semble provisoire. Cela permet de travailler à partir de ton identité plutôt que de deviner une direction.",
          "Si tu n’as pas encore de démo, décris la place de ce futur morceau : premier titre, étape d’un EP, collaboration ou recherche personnelle. Un objectif concret aide à discuter d’un accompagnement proportionné. Tu n’as pas besoin d’arriver avec toutes les réponses pour lancer cet échange.",
        ],
      },
      {
        id: "les-axes-de-travail",
        title: "Préciser la contribution attendue",
        paragraphs: [
          "La production regroupe plusieurs formes de travail. Les distinguer au départ aide à définir les responsabilités et les priorités. Tu peux rechercher une instrumentale sur mesure, une autre construction du morceau, de nouvelles textures ou un regard sur la direction artistique de plusieurs titres.",
        ],
        table: {
          headers: ["Ton besoin", "Ce que tu peux préciser"],
          rows: [
            ["Composition ou instrumentale", "L’ambiance, le mouvement et la place prévue pour la voix."],
            ["Arrangement", "Les passages à développer, alléger ou organiser autrement."],
            ["Sound design", "Les textures et effets qui participent à l’identité du morceau."],
            ["Coécriture", "Les éléments déjà écrits et la contribution que tu recherches."],
            ["Direction artistique", "Le lien entre les titres, tes références et l’univers que tu veux défendre."],
          ],
        },
      },
      {
        id: "references-et-choix",
        title: "Traduire tes références en décisions",
        paragraphs: [
          "Choisis quelques références pour leur rôle dans ton projet. Une batterie peut t’intéresser par sa retenue, un refrain par son ouverture, une voix par sa fragilité. En nommant ce détail, tu donnes un point de discussion tout en laissant de la place à une proposition personnelle.",
          "Tu peux aussi présenter ce que tu souhaites éviter. Un arrangement trop chargé, un changement d’ambiance ou une voix trop transformée sont des préférences utiles lorsqu’elles sont expliquées. Rassemble ces repères dans une note courte que les personnes impliquées pourront consulter au fil du travail.",
        ],
      },
      {
        id: "cadre-de-collaboration",
        title: "Construire un cadre de collaboration lisible",
        paragraphs: [
          "Avant de commencer, clarifie avec le studio les éléments à créer, les étapes à valider et les livrables attendus. Indique qui prend les décisions et comment les autres participants donnent leur avis. Pour un projet collectif, cette organisation évite les directions contradictoires entre deux échanges.",
          "Présente également l’origine des éléments que tu apportes : composition personnelle, instrumentale obtenue auprès d’un tiers ou collaboration déjà engagée. Les contributions, crédits et modalités d’utilisation doivent être clarifiés avec les personnes concernées. Une prestation de production ne permet pas de déduire automatiquement ces conditions.",
        ],
      },
      {
        id: "relier-les-etapes",
        title: "Prévoir l’enregistrement et la finition",
        paragraphs: [
          "Une production peut ensuite demander de nouvelles prises, un mixage et un mastering. Signale si tu souhaites discuter de tout le parcours ou d’une seule étape. Un morceau prêt à enregistrer et une idée qui demande encore plusieurs choix ne se préparent pas de la même manière.",
          "Dans ta demande, joins ce que tu as déjà, explique ce que tu cherches et indique ton calendrier envisagé. Le formulaire ouvre un brouillon dans ton application e-mail. Tu gardes la main sur son envoi, puis le studio échange avec toi sur le périmètre, le tarif et les disponibilités avant toute confirmation.",
        ],
        links: [{ href: "/book", label: "Présenter mon idée au studio" }, { href: "/enregistrement", label: "Préparer les prises qui donneront vie au morceau" }],
      },
    ],
    related: ["/enregistrement", "/mixage", "/tarifs-studio", "/a-propos"],
  },
  {
    path: "/tarifs-studio",
    category: "help",
    title: "Préparer un budget pour ton projet musical.",
    seoTitle: "Tarifs studio Genève : dès 50 CHF/h, forfaits | MTNR",
    description: "Comprends les éléments à préciser pour obtenir les modalités tarifaires de ton enregistrement, mixage, mastering ou production musicale chez MTNR.",
    eyebrow: "LE CADRE DU PROJET / TARIFS",
    intro: "Pour parler budget, le premier point est de définir le travail attendu. Un enregistrement, la reprise d’un mix existant et la création d’une instrumentale ne mobilisent pas les mêmes étapes. La grille ci-dessous présente les prix et ce qu’ils comprennent. Choisis une prestation ou un forfait, puis confirme le périmètre, les disponibilités et le total avec le studio avant le début du travail.",
    sections: [
      {
        id: "elements-du-budget",
        title: "Ce qui permet de préciser la demande",
        paragraphs: [
          "Présente le nombre de morceaux et leur état actuel. Pour un enregistrement, indique les prises envisagées et une estimation du temps. Pour un mixage, décris les pistes disponibles et les éventuelles corrections attendues. Pour une production, précise ce qui existe et ce qu’il reste à créer.",
          "Ajoute le résultat souhaité : une seule version, plusieurs déclinaisons ou un ensemble de titres à finaliser. Ces informations permettent de discuter d’un périmètre clair et de vérifier que la proposition correspond à ton besoin.",
        ],
      },
      {
        id: "comparer-les-propositions",
        title: "Les points à faire préciser dans une proposition",
        bullets: [
          "La prestation retenue et les tâches qu’elle couvre.",
          "Les fichiers ou versions qui seront remis.",
          "Les retours prévus et les conditions d’un changement de demande.",
          "Le calendrier convenu et les éléments que tu dois fournir.",
          "Le montant, la devise, les modalités de paiement et les conditions applicables.",
        ],
        paragraphs: [
          "Si ton budget est déjà défini, indique-le avec tes priorités. Tu peux distinguer ce qui doit être réalisé maintenant de ce qui peut attendre. Cette information sert à discuter d’une proposition réaliste ; elle ne remplace pas la confirmation du studio.",
        ],
      },
      {
        id: "options-et-delais",
        title: "Urgence, compléments et révisions",
        paragraphs: [
          "Le formulaire permet de signaler du mixage ou du mastering en complément, une livraison urgente souhaitée sous 48 heures et une demande de deux révisions supplémentaires. Ces choix expriment tes besoins. Leur faisabilité, leur prix éventuel et leurs modalités doivent être confirmés pour le projet.",
          "La durée sélectionnée dans le formulaire est elle aussi une estimation destinée à la discussion. Elle ne bloque aucun créneau et ne produit pas de prix automatique. Si plusieurs personnes interviennent, présente leurs rôles afin de préparer un échange complet.",
        ],
      },
      {
        id: "demander-une-proposition",
        title: "Envoyer les informations utiles",
        paragraphs: [
          "Prépare ta demande, ajoute une écoute si elle existe et explique ta date souhaitée. Le site ouvre un brouillon dans ton application e-mail. Relis-le et envoie-le pour que la conversation puisse commencer. La disponibilité, le tarif et la réservation se confirment ensuite directement avec le studio.",
        ],
        links: [{ href: "/book", label: "Préparer ma demande" }, { href: "/contact", label: "Poser une question sur mon projet" }],
      },
    ],
    related: ["/enregistrement", "/mixage", "/mastering", "/production-musicale", "/faq"],
  },
  {
    path: "/faq",
    category: "help",
    title: "Avant de passer au studio.",
    seoTitle: "FAQ · Sessions, demandes et prestations | MTNR Studio",
    description: "Les réponses utiles avant de contacter MTNR : prestations, préparation d’une session, tarifs, urgence, révisions et fonctionnement du formulaire e-mail.",
    eyebrow: "TES QUESTIONS / LA SUITE DU PROJET",
    intro: "Tu prépares une première session ou tu cherches la bonne étape pour terminer un morceau ? Voici les réponses pratiques sur les prestations et la demande de contact. Pour une contrainte particulière, décris-la dans ton message : le studio pourra préciser les modalités qui correspondent à ton projet.",
    sections: [
      {
        id: "preparer-le-premier-message",
        title: "Un premier message facile à comprendre",
        paragraphs: [
          "Indique ton nom d’artiste, la prestation recherchée, ce que tu as déjà et ce que tu souhaites obtenir. Un lien d’écoute et une date envisagée complètent utilement le brief. Si tu ne sais pas encore s’il faut enregistrer, produire ou mixer, explique simplement ce qui te bloque dans le morceau.",
        ],
        links: [{ href: "/book", label: "Préparer une demande de session" }, { href: "/contact", label: "Écrire au studio" }],
      },
    ],
    faqs: [
      { question: "Quelles prestations propose MTNR ?", answer: "Le studio présente quatre prestations musicales : enregistrement de voix ou d’instruments, mixage, mastering et production musicale. La production peut inclure composition, arrangement, instrumentales et accompagnement artistique, selon le projet convenu." },
      { question: "Le formulaire réserve-t-il une session ?", answer: "Il prépare un brouillon d’e-mail avec les informations de ton projet. Tu dois le relire et l’envoyer depuis ton application e-mail. Le studio confirme ensuite avec toi les disponibilités, le tarif et les modalités." },
      { question: "Que faire si mon application e-mail ne s’ouvre pas ?", answer: "Tu peux copier le texte de la demande, puis écrire directement à contact@mtnrconcept.fr. Le site n’envoie pas de message en arrière-plan : vérifier que ton e-mail est bien parti reste nécessaire." },
      { question: "Comment connaître le tarif ?", answer: "Consulte la grille indicative, puis décris la prestation, le nombre de morceaux, l’état des fichiers et les livrables souhaités. Le montant final est à confirmer avec le studio. La page consacrée au budget t’aide à réunir les informations utiles." },
      { question: "Puis-je demander une livraison sous 48 heures ?", answer: "Tu peux signaler cette urgence dans le formulaire. Il s’agit d’un délai souhaité, dont la faisabilité et les modalités doivent être confirmées par le studio. Cette option ne constitue pas une garantie de livraison." },
      { question: "Comment prévoir les retours et révisions ?", answer: "Le mixage standard comprend deux séries de retours regroupés et le mastering stéréo en comprend une, dans le périmètre publié. Le formulaire permet de demander deux révisions supplémentaires, à chiffrer avec le studio. Une nouvelle prise ou un changement d’arrangement constitue une demande distincte." },
      { question: "Que faut-il préparer pour enregistrer ?", answer: "Rassemble le texte, les fichiers disponibles, une ou deux références et les passages à travailler. Indique les personnes ou instruments concernés. Le guide de préparation d’une session propose une checklist pour organiser ces éléments." },
      { question: "Où se trouve le studio et comment préparer mon déplacement ?", answer: "La Cave se trouve à Genève et accueille aussi les artistes de France voisine. Son adresse est communiquée en privé après échange et confirmation du projet. Prends contact avant de te déplacer : le rendez-vous et les modalités d’accès se préparent directement avec le studio." },
    ],
    related: ["/tarifs-studio", "/guides/preparer-session-enregistrement", "/guides/difference-mixage-mastering", "/contact"],
  },
  {
    path: "/a-propos",
    category: "studio",
    title: "La Cave, un espace pour chercher ton son.",
    seoTitle: "La Cave · Studio et collectif MTNR Concept à Genève",
    description: "Découvre La Cave et l’esprit MTNR Concept : un studio musical indépendant à Genève, un collectif et un accompagnement de la création au mastering.",
    eyebrow: "MTNR CONCEPT / LA CAVE",
    intro: "MTNR Concept réunit un studio musical indépendant et un collectif à Genève, ouvert aussi aux artistes de France voisine. La Cave est le nom donné à cet espace de création : un lieu pour essayer une idée, lui donner du caractère et avancer vers un morceau qui te ressemble. Le son y tient la première place.",
    sections: [
      {
        id: "une-direction-personnelle",
        title: "Une identité à faire entendre",
        paragraphs: [
          "Le site porte quatre valeurs : authenticité, communauté, expérimentation et indépendance. Elles donnent une direction au projet MTNR. Trouver une couleur, défendre une interprétation et laisser une place à la recherche font partie de cette manière d’aborder la musique.",
          "Un projet peut commencer par un texte, une démo ou une envie encore difficile à décrire. La première conversation sert à comprendre cette matière et ce que tu souhaites en faire. Tu peux apporter des références, mais aussi raconter ce qui distingue ton propre univers.",
        ],
      },
      {
        id: "le-collectif",
        title: "Les voix présentées par la Cave",
        paragraphs: [
          "La page artistes met en avant U.D Sensei, Mairo, Nevzed et Aray. Production, voix et écriture s’y croisent. Le carrousel permet de découvrir les profils présentés, puis la vidéothèque ouvre une sélection de clips à écouter et à regarder.",
          "Ces rencontres donnent une place au collectif dans l’identité du studio. Si tu imagines une collaboration ou une session à plusieurs, explique ton idée lors du premier échange afin de préciser les participants et la contribution recherchée.",
        ],
        links: [{ href: "/artists", label: "Découvrir les artistes et la vidéothèque" }],
      },
      {
        id: "le-parcours-du-morceau",
        title: "Des étapes qui suivent ton projet",
        paragraphs: [
          "MTNR présente quatre axes d’accompagnement : l’enregistrement, le mixage, le mastering et la production musicale. Tu peux avoir besoin d’une seule étape ou vouloir discuter d’un parcours plus large. La prestation se définit à partir des éléments disponibles et du résultat attendu.",
          "La Cave se découvre aussi à travers l’univers visuel du site : les matières, les animations et la lumière UV font partie de cette identité. L’adresse précise est communiquée en privé après échange et confirmation du projet. Les informations d’accès et le rendez-vous se préparent directement avec le studio.",
        ],
        links: [{ href: "/what-we-do", label: "Explorer le studio et ses prestations" }, { href: "/contact", label: "Commencer la conversation" }],
      },
    ],
    related: ["/artists", "/production-musicale", "/enregistrement", "/contact"],
  },
  {
    path: "/guides/preparer-session-enregistrement",
    category: "guide",
    title: "Préparer une session d’enregistrement, du brief aux prises.",
    seoTitle: "Préparer sa session d’enregistrement : checklist | MTNR",
    description: "Texte, instrumentale, références et priorités : une checklist concrète pour préparer ta session d’enregistrement et arriver avec les bons éléments au studio.",
    eyebrow: "GUIDE / AVANT LA PREMIÈRE PRISE",
    readingTime: "5 min",
    intro: "Une session commence avant l’entrée en cabine. Le travail le plus utile consiste souvent à choisir la bonne version du morceau, clarifier ce que tu veux enregistrer et rassembler les éléments nécessaires. Ce guide te propose une méthode de préparation que tu peux adapter à ton projet, que ce soit ta première prise ou une nouvelle étape d’un EP.",
    sections: [
      {
        id: "choisir-un-objectif",
        title: "1. Écris l’objectif de la session en une phrase",
        paragraphs: [
          "Essaie une formulation concrète : « enregistrer la voix principale et les doubles du refrain », « reprendre les passages du deuxième couplet » ou « chercher deux interprétations du même texte ». Cette phrase te permet d’organiser le travail et de vérifier que tout le monde prépare la même chose.",
          "Fais ensuite une liste de priorités. Le résultat indispensable vient en premier ; les essais et les ajouts viennent après. Si tu as plusieurs morceaux, choisis un ordre de travail provisoire et indique lesquels sont les mieux préparés. La durée envisagée peut alors être discutée à partir de tâches identifiables.",
        ],
      },
      {
        id: "preparer-les-fichiers",
        title: "2. Constitue un dossier simple à ouvrir",
        paragraphs: [
          "Rassemble les éléments dans un dossier au nom du projet. Identifie la version de l’instrumentale, le texte et l’éventuelle maquette. Garde une copie de ce dossier avant de partir et vérifie que les liens de transfert permettent bien d’accéder aux fichiers. Un nom comme Titre_Instrumentale_V03 est plus facile à retrouver que plusieurs fichiers appelés final.",
          "Demande au studio quels formats préparer. Si tu as les pistes séparées de ton arrangement, signale-le ; si tu disposes seulement d’une instrumentale déjà réunie, explique aussi cette situation. Le but est de connaître les possibilités avant la session, sans improviser un export important à la dernière minute.",
        ],
        bullets: [
          "Un dossier principal portant le nom du morceau ou du projet.",
          "Une version clairement identifiée de chaque fichier utile.",
          "Le texte, les repères de structure et une maquette si elle existe.",
          "Une note courte sur les éléments provisoires et ceux à conserver.",
        ],
      },
      {
        id: "preparer-interpretation",
        title: "3. Repère les décisions d’interprétation",
        paragraphs: [
          "Relis ton texte avec l’instrumentale choisie. Note les entrées, les fins de phrases et les passages dont le placement te pose question. Tu peux marquer les mots à appuyer et les moments où tu veux changer d’énergie. Cette préparation te donne des repères sans figer chaque détail de la performance.",
          "Pour une voix, la technique de prise et l’environnement participent au résultat, tout comme l’interprétation préparée. Shure souligne ce lien entre performance, placement du micro et conditions d’enregistrement. Sur place, explique ce que tu ressens dans le retour casque et les passages où tu as besoin d’un repère plus clair.",
          "Si tu enregistres un instrument, précise lequel avant la venue et demande ce qu’il faut apporter. Vérifie tes propres accessoires et les éléments nécessaires à ton jeu. Cette vérification concerne ta préparation ; elle ne suppose pas que le studio possède un équipement particulier.",
        ],
      },
      {
        id: "expliquer-les-references",
        title: "4. Donne un rôle à chaque référence",
        paragraphs: [
          "Choisis une ou deux écoutes et explique le détail qui t’intéresse. Il peut s’agir de la proximité d’une voix, d’un refrain plus libre ou d’une façon de laisser respirer une phrase. Une référence devient utile quand tu peux dire pourquoi tu l’as choisie.",
          "Sépare les indications d’interprétation de celles qui concernent les effets ou le mixage. Tu peux vouloir une prise très directe tout en imaginant un grand espace dans le morceau terminé. Le signaler aide à préparer les étapes suivantes et à conserver l’intention pendant l’enregistrement.",
        ],
      },
      {
        id: "organiser-les-decisions",
        title: "5. Prévois comment tu choisiras les prises",
        paragraphs: [
          "Décide qui donne les retours si plusieurs personnes participent au projet. Après une écoute, formule une remarque liée à un passage : un mot moins clair, une énergie que tu préfères ou une entrée à reprendre. Note les prises appréciées au lieu de compter uniquement sur ta mémoire.",
          "Garde aussi une place pour les découvertes. Une interprétation peut t’intéresser pour une raison que tu n’avais pas anticipée. L’important est de pouvoir expliquer ce choix et de le retrouver ensuite, au moment de sélectionner les éléments qui serviront au montage ou au mixage.",
        ],
      },
      {
        id: "verifier-avant-le-depart",
        title: "6. Confirme les éléments pratiques",
        paragraphs: [
          "Avant de te déplacer, vérifie le rendez-vous, l’adresse, les participants et les modalités convenues. Précise les besoins particuliers dans ton échange avec le studio. Pense également à la suite : quels fichiers souhaites-tu récupérer et qui travaillera sur le morceau après les prises ?",
          "Chez MTNR, la demande de session prépare un brouillon d’e-mail que tu envoies depuis ton application. Tu peux y présenter cette checklist en quelques lignes : objectif, nombre de morceaux, fichiers disponibles et date envisagée. Les disponibilités, le contenu de la prestation et le tarif restent à confirmer avec le studio.",
        ],
        links: [{ href: "/enregistrement", label: "Découvrir l’enregistrement chez MTNR" }, { href: "/book", label: "Préparer ma demande de session" }],
      },
    ],
    related: ["/enregistrement", "/guides/exporter-pistes-mixage", "/tarifs-studio", "/faq"],
    sources: [{ label: "Shure — How to Record and Mix Vocals", href: "https://www.shure.com/en-US/insights/how-to-record-and-mix-vocals" }],
  },
  {
    path: "/guides/difference-mixage-mastering",
    category: "guide",
    title: "Mixage ou mastering : quelle étape pour ton morceau ?",
    seoTitle: "Mixage et mastering : comprendre la différence | MTNR",
    description: "Comprends la différence entre mixage et mastering, situe les besoins de ton morceau et prépare les bons fichiers et questions avant de contacter le studio.",
    eyebrow: "GUIDE / COMPRENDRE LES ÉTAPES",
    readingTime: "5 min",
    intro: "Tu veux terminer un morceau, mais tu hésites sur la prestation à demander. Les mots mixage et mastering désignent deux moments du travail audio. Pour les distinguer, pars des éléments que tu possèdes et du changement que tu recherches. Voici des repères, des exemples et des questions qui peuvent t’aider à décrire ton besoin au studio.",
    sections: [
      {
        id: "les-deux-echelles",
        title: "Le travail sur les pistes et le travail sur l’ensemble",
        paragraphs: [
          "Le mixage organise les différentes pistes d’un morceau : voix, batterie, basse, instruments et effets. Le mastering intervient sur le mix retenu, généralement un fichier stéréo, pour sa finalisation et sa préparation à la diffusion. iZotope décrit cette différence d’échelle et souligne aussi la cohérence recherchée entre les titres d’un même projet.",
          "Cette distinction t’aide à préciser ta demande. Tu peux décrire un élément isolé qui te gêne, une relation entre plusieurs pistes ou une impression qui concerne tout le morceau. Ces observations donnent un point de départ à l’échange, même si tu ne connais pas le nom des traitements techniques.",
        ],
        table: {
          headers: ["Repère", "Mixage", "Mastering"],
          rows: [
            ["Point de départ habituel", "Les pistes du morceau", "Le mix sélectionné"],
            ["Sujet principal", "Les relations entre les éléments", "La finalisation de l’ensemble"],
            ["Question à préparer", "Qu’est-ce qui doit prendre une autre place ?", "Qu’est-ce que je veux préserver et pour quelle sortie ?"],
          ],
        },
      },
      {
        id: "decrire-un-besoin",
        title: "Transforme une impression en un exemple précis",
        paragraphs: [
          "Prends une phrase comme « le morceau manque de présence ». Elle peut recouvrir plusieurs attentes. Tu peux vouloir comprendre davantage la voix, retrouver un détail instrumental ou obtenir une sensation différente sur l’ensemble. Choisis un passage et décris ce que tu voudrais y entendre : tu fournis alors une information que le studio peut discuter.",
          "Évite de décider seul de la prestation à partir d’un adjectif. Joins une écoute, précise la version et indique ce qui te convient déjà. Une observation accompagnée de son contexte est plus utile qu’une demande de réglage dont tu ne connais pas les conséquences sur le morceau.",
        ],
      },
      {
        id: "trois-situations",
        title: "Trois situations pour situer ton projet",
        steps: [
          { title: "Tes prises sont disponibles, mais tu n’as pas choisi les voix.", text: "Présente cet état du projet. Il reste des décisions sur la matière à utiliser avant de finaliser le morceau. Indique les alternatives que tu veux comparer et demande comment intégrer ce travail à la prestation envisagée." },
          { title: "Tu aimes le morceau, sauf un passage particulier.", text: "Note le moment exact et ce que tu souhaites changer. Précise si tu disposes des pistes séparées. Le studio peut ainsi comprendre la demande à partir des éléments réellement accessibles, au lieu de supposer que chaque élément peut être modifié indépendamment." },
          { title: "Tu as plusieurs mixes choisis pour un EP.", text: "Présente-les ensemble avec l’ordre envisagé, les différences voulues et ton projet de sortie. Tu donnes les éléments utiles pour discuter du mastering, des versions attendues et de la cohérence que tu souhaites conserver entre les titres." },
        ],
      },
      {
        id: "fichiers-et-versions",
        title: "Prépare les fichiers correspondant à la demande",
        paragraphs: [
          "Fais l’inventaire de ce que tu possèdes : projet de travail, pistes audio, groupes d’instruments, mix d’écoute ou version déjà finalisée. Tu peux mentionner les éléments manquants et demander ce qui sera nécessaire avant de lancer un nouvel export.",
          "Nomme les versions avec le titre et un repère clair. Si tu transmets un mix actuel et une ancienne référence, explique leur rôle. Un petit document qui indique ce qui est validé, ce qui reste à discuter et qui prend la décision évite de travailler sur une version choisie par erreur.",
        ],
        links: [{ href: "/guides/exporter-pistes-mixage", label: "Organiser les exports destinés au mixage" }],
      },
      {
        id: "preparer-la-validation",
        title: "Prévois une validation pour chaque étape",
        paragraphs: [
          "Avant de demander la finalisation, rassemble les avis des personnes impliquées. Tu peux utiliser trois rubriques : à conserver, à modifier et à confirmer. Cette organisation rend les retours plus faciles à suivre et te permet de distinguer une préférence personnelle d’une décision commune au projet.",
          "Chez MTNR, le mixage et le mastering figurent parmi les prestations proposées. Décris ton besoin et les fichiers disponibles dans la demande. Le formulaire prépare un brouillon d’e-mail ; le contenu du travail, le tarif et le calendrier se précisent avec le studio. Si ton morceau doit encore évoluer dans sa composition ou son arrangement, la production musicale peut également entrer dans cette discussion.",
        ],
        links: [{ href: "/mixage", label: "Préparer un projet de mixage" }, { href: "/mastering", label: "Préparer un projet de mastering" }, { href: "/production-musicale", label: "Revenir à la construction du morceau" }],
      },
    ],
    related: ["/mixage", "/mastering", "/guides/exporter-pistes-mixage", "/guides/preparer-sortie-single-ep"],
    sources: [{ label: "iZotope — What is the difference between mixing and mastering?", href: "https://izotope.com/community/blog/what-is-the-difference-between-mixing-and-mastering" }],
  },
  {
    path: "/guides/exporter-pistes-mixage",
    category: "guide",
    title: "Préparer tes pistes pour le mixage",
    seoTitle: "Exporter ses pistes pour un mixage : le guide | MTNR",
    description: "Prépare tes pistes audio pour le mixage : exports alignés, effets, noms de fichiers et vérifications. Une méthode claire pour transmettre ton morceau à MTNR.",
    eyebrow: "LE GUIDE / AVANT LE MIX",
    intro: "Ton morceau existe dans ton logiciel. Pour le confier au mixage, il faut maintenant transmettre ce qui permet de comprendre ta production et de retrouver tes intentions. Un dossier bien préparé évite les fichiers manquants, les versions ambiguës et les échanges inutiles. Voici une méthode à adapter avec le studio avant ton export.",
    readingTime: "5 min",
    sections: [
      {
        id: "choisir-les-bons-fichiers",
        title: "Pistes individuelles ou stems : précise ce que tu envoies",
        paragraphs: [
          "Une piste individuelle contient un élément séparé : voix principale, doublure, grosse caisse ou synthétiseur. Un stem regroupe plusieurs éléments, par exemple toutes les batteries ou tous les chœurs. Les deux formats ne donnent pas la même liberté de travail.",
          "Avant de lancer un export massif, explique ce que tu as : projet complet, instrumental stéréo, voix séparées ou groupes déjà traités. Demande quel niveau de séparation convient au mixage prévu. Joins aussi une écoute de ta version actuelle pour montrer la direction que tu souhaites garder.",
        ],
        links: [{ href: "/mixage", label: "Comprendre le travail de mixage" }],
      },
      {
        id: "figer-une-version",
        title: "Commence par une version clairement identifiée",
        paragraphs: ["Fais une copie de ton projet avant de préparer les fichiers. Choisis la version qui doit réellement partir au mixage et range les essais ailleurs. Si tu hésites entre deux refrains, indique-le explicitement : le dossier ne doit pas obliger la personne qui le reçoit à deviner ton choix."],
        bullets: [
          "Garde une seule prise principale clairement désignée pour chaque partie.",
          "Nomme les doublures, harmonies et ad-libs selon leur rôle.",
          "Note le tempo et les éventuels changements de tempo.",
          "Signale les passages encore provisoires et les décisions attendues.",
          "Conserve ton projet original et une sauvegarde séparée.",
        ],
      },
      {
        id: "regler-export",
        title: "Fais un export qui se réassemble facilement",
        paragraphs: ["Les commandes varient selon le logiciel. Le principe reste de produire des fichiers qui retrouvent leur place ensemble, sans déplacer chaque entrée à l’oreille. La documentation Ableton recommande une plage commune couvrant tout l’arrangement et une exportation sans normalisation."],
        steps: [
          { title: "Définis une plage commune", text: "Utilise le même départ et la même fin pour tous les fichiers. Prévois la fin des réverbérations et des délais utiles au morceau." },
          { title: "Choisis les paramètres avec le studio", text: "Conviens du format PCM WAV ou AIFF, de la résolution et de la fréquence d’échantillonnage. Aucun chiffre unique ne convient automatiquement à tous les projets." },
          { title: "Vérifie les options d’export", text: "Contrôle la normalisation, les pistes muettes, les solos et le routage. Une option oubliée peut changer le contenu de ton dossier." },
          { title: "Exporte puis réimporte", text: "Ouvre une session vide et réimporte les fichiers au même point. Écoute le morceau entier pour vérifier les entrées, les coupures et les éléments manquants." },
        ],
      },
      {
        id: "effets-et-intention",
        title: "Explique les effets qui font partie de ton identité",
        paragraphs: [
          "Une distorsion, une correction de hauteur assumée ou une réverbération très particulière peut appartenir à l’écriture du morceau. Note les traitements que tu considères comme essentiels. Si le studio demande une version avec et sans certains effets, donne-leur des noms sans ambiguïté.",
          "Évite de modifier tous tes traitements au dernier moment sans garder une écoute de référence. Précise aussi si un effet provient d’une piste, d’un groupe ou du bus principal : cela aide à comprendre pourquoi un export séparé sonne différemment.",
        ],
      },
      {
        id: "organiser-dossier",
        title: "Prépare un dossier que l’on comprend en l’ouvrant",
        paragraphs: ["Un nom comme « Artiste_Titre_V03 » est plus facile à suivre qu’une succession de « final » et de « vraiment-final ». Dans ce dossier, sépare les pistes, l’écoute de référence et les notes. Garde un nom stable lorsque tu remplaces un fichier et explique ce qui a changé."],
        bullets: [
          "Pistes : un numéro et un rôle lisible, par exemple « 01_Voix_Principale ».",
          "Référence : ta version d’écoute actuelle, clairement datée ou numérotée.",
          "Notes : tempo, intentions, passages à surveiller et choix encore ouverts.",
          "Influences : quelques références accompagnées de ce que tu apprécies.",
          "Versions : liste des fichiers remplacés depuis le précédent envoi.",
        ],
      },
      {
        id: "transmettre",
        title: "Envoie un brief court avec tes fichiers",
        paragraphs: [
          "Décris le résultat recherché avec des exemples précis : une voix plus proche, un refrain plus ouvert ou une basse qui reste lisible. Les repères temporels sont utiles pour signaler un passage. Une référence musicale sert à expliquer une intention ; elle ne remplace pas les particularités de ton morceau.",
          "Contacte le studio pour convenir du transfert et des modalités. Le formulaire MTNR prépare un brouillon d’e-mail : tu le relis et l’envoies toi-même, puis le projet est confirmé ensemble.",
        ],
        links: [{ href: "/book", label: "Préparer ma demande de mixage" }, { href: "/contact", label: "Vérifier mes fichiers avec le studio" }],
      },
    ],
    faqs: [
      { question: "Je n’ai qu’une instrumentale stéréo : puis-je préparer un mixage ?", answer: "Explique ce dont tu disposes. Des voix séparées et une instrumentale stéréo peuvent constituer un point de départ, mais elles offrent moins de contrôle sur les instruments qu’un ensemble de pistes séparées." },
      { question: "Faut-il envoyer également un master ?", answer: "Si tu as une version traitée qui représente ton intention, identifie-la comme référence d’écoute. Demande au studio quels fichiers doivent servir au travail ; ne remplace pas les pistes demandées par cette seule référence." },
    ],
    related: ["/mixage", "/mastering", "/guides/preparer-sortie-single-ep"],
    sources: [{ label: "Ableton — Importing and exporting stems", href: "https://help.ableton.com/hc/en-us/articles/360000843404-Importing-and-exporting-stems" }],
  },
  {
    path: "/guides/preparer-sortie-single-ep",
    category: "guide",
    title: "Préparer la sortie de ton single ou de ton EP",
    seoTitle: "Préparer la sortie d’un single ou d’un EP | MTNR",
    description: "Prépare la sortie de ton single ou de ton EP : versions audio, crédits, visuels, distribution et calendrier. Une checklist pour avancer avec méthode.",
    eyebrow: "LE GUIDE / DU MORCEAU À LA SORTIE",
    intro: "Un morceau terminé et une sortie prête sont deux étapes différentes. Il reste à valider les fichiers, rassembler les informations, organiser la distribution et expliquer ton projet à ceux qui vont l’écouter. Ce guide t’aide à mettre les décisions dans le bon ordre, sans choisir une date qui laisse trop peu de place aux derniers réglages.",
    readingTime: "5 min",
    sections: [
      {
        id: "definir-sortie",
        title: "Décide ce que tu veux faire entendre",
        paragraphs: [
          "Commence par une phrase : pourquoi ce titre sort-il maintenant, et quelle facette de ton univers montre-t-il ? Pour un EP, cherche aussi ce qui relie les morceaux. Cette intention aide à choisir le titre mis en avant, les visuels et les extraits à partager.",
          "Fixe ensuite le périmètre du projet : liste des titres, versions nécessaires, invités et personnes qui doivent valider. Si un arrangement ou une prise reste ouvert, traite cette décision avant de considérer le morceau comme terminé.",
        ],
        links: [{ href: "/production-musicale", label: "Développer mon projet musical" }],
      },
      {
        id: "valider-audio",
        title: "Organise une vraie validation audio",
        paragraphs: [
          "Regroupe tes retours de mixage au lieu d’envoyer une nouvelle remarque après chaque écoute. Note le titre, le passage et ce que tu veux faire évoluer. Distingue une demande précise d’une impression que tu souhaites discuter avec le studio.",
          "Pour un EP, écoute aussi l’ensemble dans l’ordre envisagé. Vérifie les entrées, les fins et la sensation de continuité. Une fois les versions retenues, identifie clairement les fichiers destinés au mastering et les références qui servent seulement à l’écoute.",
        ],
        links: [{ href: "/mixage", label: "Préparer le mixage" }, { href: "/mastering", label: "Comprendre le mastering" }],
      },
      {
        id: "dossier-sortie",
        title: "Rassemble les informations avant de distribuer",
        paragraphs: ["Crée un document partagé ou un dossier unique pour les informations de sortie. Vérifie l’orthographe des noms avec les personnes concernées et contrôle les autorisations nécessaires pour les éléments utilisés. Une information provisoire doit être identifiée comme telle, plutôt que copiée dans plusieurs formulaires."],
        bullets: [
          "Nom d’artiste, titre du projet et titres des morceaux.",
          "Artistes invités et crédits des différentes contributions.",
          "Ordre des titres et versions retenues pour la publication.",
          "Pochette finale, avec ses fichiers sources conservés.",
          "Paroles et informations demandées par le distributeur.",
          "Contact de la personne qui coordonne les validations.",
        ],
      },
      {
        id: "construire-calendrier",
        title: "Construis le calendrier à partir des étapes restantes",
        paragraphs: [
          "Demande les délais de traitement à ton distributeur et réserve une marge pour corriger un fichier ou une information. Intègre aussi le temps de tes propres retours. Les disponibilités du studio, les révisions et la livraison doivent être convenues pour ton projet.",
          "Le tableau suivant décrit un ordre de travail, pas un engagement de délai. Tant que les éléments indispensables ne sont pas validés, garde la date de sortie comme un objectif à confirmer.",
        ],
        table: {
          headers: ["Étape", "Décision à verrouiller"],
          rows: [
            ["Avant le mix final", "Prises, arrangement, références et demandes de versions."],
            ["Avant le mastering", "Mix validé, ordre des titres et destination des fichiers."],
            ["Avant la distribution", "Audio, pochette, crédits et informations de publication."],
            ["Avant l’annonce", "Date confirmée et liens disponibles selon le distributeur."],
            ["Après la sortie", "Vérification des pages et suivi des premiers retours."],
          ],
        },
      },
      {
        id: "spotify-pitch",
        title: "Anticipe la distribution et le pitch",
        paragraphs: [
          "Sur Spotify, la proposition d’un titre aux équipes éditoriales se prépare dans Spotify for Artists avant sa sortie. L’aide officielle demande au moins sept jours d’avance ; le guide de préparation d’une sortie conseille deux semaines. Cette marge s’ajoute au temps nécessaire pour livrer la musique par ton distributeur.",
          "Le pitch ne garantit pas une sélection éditoriale. Prépare une présentation précise du morceau, de son contexte et de ton projet. Vérifie les modalités actuelles de chaque plateforme au moment de l’envoi : une règle Spotify ne vaut pas automatiquement ailleurs.",
        ],
      },
      {
        id: "communication",
        title: "Prépare quelques contenus que tu peux réellement utiliser",
        paragraphs: [
          "Choisis des formats cohérents avec ton univers et ton temps disponible. Un extrait qui montre une intention, une image de session ou une courte explication du morceau peuvent donner matière à la découverte. Pour chaque contenu, décide ce que la personne doit comprendre et où elle peut écouter la suite.",
          "Prépare les textes, les visuels et les liens dans le même dossier. Garde aussi une version courte de ta présentation pour répondre facilement à une demande de média, de programmateur ou de collaborateur.",
        ],
      },
      {
        id: "jour-sortie",
        title: "Vérifie la sortie et garde une trace de ce qui fonctionne",
        paragraphs: [
          "Le jour venu, ouvre les liens comme le ferait un auditeur. Contrôle les titres, la pochette, l’attribution au bon profil et les versions publiées. Signale rapidement une anomalie à ton distributeur avec le lien concerné.",
          "Conserve ensuite tes fichiers validés, les crédits et tes notes de campagne. Regarde quels contenus suscitent des écoutes ou des échanges utiles. Ces observations serviront à préparer la prochaine sortie avec davantage de repères.",
        ],
        links: [{ href: "/book", label: "Préparer le travail audio de mon projet" }, { href: "/tarifs-studio", label: "Comprendre les éléments d’un devis" }],
      },
    ],
    faqs: [
      { question: "Dois-je annoncer la date avant la fin du mastering ?", answer: "Vérifie d’abord que les étapes restantes et les délais de distribution la rendent réaliste. Une date annoncée trop tôt peut réduire la marge disponible pour les corrections." },
      { question: "MTNR confirme-t-il automatiquement ma session ou ma sortie ?", answer: "Non. Le formulaire prépare un brouillon d’e-mail que tu envoies toi-même. La prestation, les disponibilités et les modalités sont ensuite confirmées avec le studio." },
    ],
    related: ["/mastering", "/production-musicale", "/guides/exporter-pistes-mixage"],
    sources: [
      { label: "Spotify — Proposer un titre aux équipes éditoriales", href: "https://support.spotify.com/us/artists/article/pitching-music-and-videos-to-playlist-editors/" },
      { label: "Spotify for Artists — Preparing for Release Day and Beyond", href: "https://artists.spotify.com/blog/release-guide-preparing-for-release-day" },
    ],
  },
];
