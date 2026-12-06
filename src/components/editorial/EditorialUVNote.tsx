import { useRef, type CSSProperties } from "react";
import { useTorch } from "@/components/effects/TorchContext";
import { useUVMode } from "@/components/effects/UVModeContext";
import { useUVReveal } from "@/components/effects/UVText";
import { StudioSymbol } from "@/components/studio/StudioSymbol";
import "@/styles/editorial-uv.css";

type Placement = "hero" | "margin" | "footer";
type PageNotes = Record<Placement, string>;

// These are incidental inscriptions, never a replacement for the visible
// services, prices or practical information on the page.
const notes: Record<string, PageNotes> = {
  "/enregistrement": {
    hero: "Il y a une vérité que seule la première prise connaît.",
    margin: "Le voyant rouge s’allume. Le reste peut disparaître.",
    footer: "Les murs gardent l’écho. Toi, tu gardes le morceau.",
  },
  "/mixage": {
    hero: "Entre deux pistes, il reste une place pour le frisson.",
    margin: "Tous les sons n’ont pas besoin d’être au premier plan.",
    footer: "Le détail que tu cherchais était dans le silence.",
  },
  "/mastering": {
    hero: "La dernière couche ne doit pas effacer la première émotion.",
    margin: "Plus fort n’est pas toujours plus près.",
    footer: "La fin du studio. Le début du voyage.",
  },
  "/production-musicale": {
    hero: "Une idée fragile peut devenir le cœur du morceau.",
    margin: "La bonne direction commence parfois par un détour.",
    footer: "Si ça te ressemble, garde cette étrangeté.",
  },
  "/tarifs-studio": {
    hero: "Le vrai luxe : faire de la place à ton idée.",
    margin: "Une session se mesure aussi aux déclics.",
    footer: "On peut compter les heures. Pas les frissons.",
  },
  "/faq": {
    hero: "Les bonnes questions ouvrent les portes discrètes.",
    margin: "Tu peux venir avec une idée encore floue.",
    footer: "La curiosité connaît déjà le chemin.",
  },
  "/a-propos": {
    hero: "La Cave est un lieu. L’élan, c’est toi.",
    margin: "Certaines portes se trouvent à l’oreille.",
    footer: "Le mystère commence là où le bruit s’arrête.",
  },
  "/guides": {
    hero: "Il y a des marges pour les idées qui débordent.",
    margin: "Les règles t’aident à trouver ton propre détour.",
    footer: "Tourne la page. Garde le frisson.",
  },
  "/guides/preparer-session-enregistrement": {
    hero: "Le meilleur bagage reste ce que tu veux raconter.",
    margin: "Prépare le terrain. Laisse une porte à l’imprévu.",
    footer: "La prise parfaite n’est pas toujours la plus vivante.",
  },
  "/guides/difference-mixage-mastering": {
    hero: "Un même morceau. Deux façons de l’écouter.",
    margin: "Rassembler les voix, puis laisser le morceau respirer.",
    footer: "Tu l’entends autrement. C’est souvent là que ça commence.",
  },
  "/guides/exporter-pistes-mixage": {
    hero: "Les pistes séparées racontent déjà la même histoire.",
    margin: "Même point de départ. Mille chemins dans le mix.",
    footer: "Un peu d’ordre dans les fichiers. Tout l’espace pour créer.",
  },
  "/guides/preparer-sortie-single-ep": {
    hero: "Le morceau sort. L’histoire continue.",
    margin: "Laisse aussi le silence annoncer la suite.",
    footer: "Quelqu’un l’entendra pour la toute première fois.",
  },
};

const traceNumbers: Record<Placement, string> = { hero: "01", margin: "02", footer: "03" };
const mask = "radial-gradient(circle 210px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 65%, transparent 100%)";

/**
 * Keep this small, in-flow note outside transformed/parallax artwork. The two
 * copies share a grid cell, so revealing ink cannot change the page height.
 */
export function EditorialUVNote({ path, placement = "hero" }: { path: string; placement?: Placement }) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const originalRef = useRef<HTMLSpanElement>(null);
  const message = notes[path]?.[placement];
  const active = isTorchActive && uvMode && Boolean(message);
  const messageRef = useUVReveal<HTMLParagraphElement>(active, mousePosition, 210, {
    originalRef,
    containOnMobile: true,
  });

  if (!message) return null;

  return <div className={`editorial-uv-note editorial-uv-note--${placement}`} data-editorial-uv={placement}>
    <span ref={originalRef} className="editorial-uv-note__trace" aria-hidden="true">
      <StudioSymbol name="asterisk" />
      <span>Trace {traceNumbers[placement]} <i /> Encre invisible</span>
      <b />
    </span>
    <p ref={messageRef} className="editorial-uv-note__message uv-viewport-bound"
      style={{
        visibility: "hidden",
        maskImage: mask,
        WebkitMaskImage: mask,
        "--uv-font-size": "1.125rem",
      } as CSSProperties}>
      {message}
    </p>
  </div>;
}
