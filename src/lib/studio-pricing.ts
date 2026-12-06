export type StudioOffer = {
  id: string;
  name: string;
  amount: number;
  unit: string;
  startsAt?: boolean;
  servicePath: string;
  bookingService: "recording" | "mixage" | "mastering" | "production" | "beatmaking";
  duration: number;
  scope: string[];
  note: string;
  pack?: boolean;
};

/** Public CHF prices and their scope: shared by pages, booking and structured data. */
export const studioOffers: StudioOffer[] = [
  {
    id: "enregistrement", name: "Enregistrement accompagné", amount: 50, unit: "/ heure",
    servicePath: "/enregistrement", bookingService: "recording", duration: 120,
    scope: ["Session de 2 h minimum, soit 100 CHF.", "Réglages, accompagnement à la prise et enregistrement pendant le créneau.", "Export des prises retenues."],
    note: "Mixage et mastering séparés. Le temps supplémentaire se décide ensemble avant de prolonger la session.",
  },
  {
    id: "mixage", name: "Mixage standard", amount: 150, unit: "/ titre",
    servicePath: "/mixage", bookingService: "mixage", duration: 60,
    scope: ["Un morceau de 5 minutes maximum, jusqu’à 16 pistes audio organisées.", "Équilibre, traitements, effets et export du mix stéréo.", "Deux séries de retours regroupés sur le même arrangement."],
    note: "Plus de pistes, montage important, correction détaillée de justesse ou nouvel arrangement : sur devis. Mastering séparé.",
  },
  {
    id: "mastering", name: "Mastering stéréo", amount: 50, unit: "/ titre",
    servicePath: "/mastering", bookingService: "mastering", duration: 60,
    scope: ["Un mix stéréo validé de 5 minutes maximum.", "Traitement final, fichier WAV et version d’écoute.", "Une série de retours regroupés."],
    note: "Un nouveau mix, un mastering par stems ou un titre plus long est chiffré séparément avant intervention.",
  },
  {
    id: "production", name: "Production & arrangement", amount: 60, unit: "/ heure",
    servicePath: "/production-musicale", bookingService: "production", duration: 60,
    scope: ["Séance de création ou d’arrangement autour de ton projet.", "Objectif et durée définis avant le travail.", "Périmètre et livrables convenus ensemble."],
    note: "Pour une composition complète ou une instrumentale sur mesure, on établit un devis dédié.",
  },
  {
    id: "instrumentale", name: "Instrumentale sur mesure", amount: 300, unit: "/ projet", startsAt: true,
    servicePath: "/production-musicale", bookingService: "beatmaking", duration: 120,
    scope: ["Création à partir d’un brief et de références.", "Devis adapté à la composition et à l’arrangement demandés.", "Livrables, retours et conditions d’utilisation précisés avant de commencer."],
    note: "L’exclusivité et les droits d’utilisation sont convenus par écrit ; ils ne sont pas supposés inclus automatiquement.",
  },
  {
    id: "session-4h", name: "Session 4 heures", amount: 180, unit: "/ session", pack: true,
    servicePath: "/enregistrement", bookingService: "recording", duration: 240,
    scope: ["Quatre heures d’enregistrement accompagné.", "Réglages, prises et export des prises retenues.", "20 CHF de moins que quatre heures au tarif horaire."],
    note: "Mixage et mastering séparés. Créneau et projet confirmés avant la session.",
  },
  {
    id: "single", name: "Single : de la prise au master", amount: 280, unit: "/ titre", pack: true,
    servicePath: "/enregistrement", bookingService: "recording", duration: 120,
    scope: ["Deux heures d’enregistrement accompagné.", "Mixage standard et mastering d’un titre : 5 minutes maximum, jusqu’à 16 pistes.", "Deux séries de retours sur le mix, puis une sur le master."],
    note: "20 CHF de moins que les prestations séparées. L’instrumentale, le temps supplémentaire et les changements d’arrangement ne sont pas inclus.",
  },
];

export const offerPriceLabel = (offer: StudioOffer) => `${offer.startsAt ? "À partir de " : ""}${offer.amount} CHF ${offer.unit}`;
export const serviceOffer = (path: string) => studioOffers.find(offer => offer.servicePath === path && !offer.pack);
export const pricingNotes = [
  "Prix annoncés en francs suisses pour le périmètre indiqué. Le total et les livrables sont confirmés avant le début du travail.",
  "Une série de retours correspond à une liste consolidée d’ajustements. Les nouvelles prises, versions ou modifications d’arrangement sont chiffrées séparément.",
  "Aucun supplément n’est engagé sans ton accord. Les délais, les demandes urgentes, les EP et les albums se discutent selon le projet et les disponibilités.",
];
