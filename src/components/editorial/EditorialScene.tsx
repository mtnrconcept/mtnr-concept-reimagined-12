import type { CSSProperties } from "react";
import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { UVPaintSplash } from "@/components/effects/UVPaintSplash";
import "@/styles/editorial-scene.css";

type SceneMotif = "tape" | "tracks" | "record" | "notes";
type SceneTheme = {
  serial: string;
  accent: string;
  hue: string;
  title: [string, string];
  caption: string;
  sticker: [string, string];
  motif: SceneMotif;
};

const themes: Record<string, SceneTheme> = {
  "/enregistrement": { serial: "01 / REC", accent: "#e5f04a", hue: "0deg", title: ["PREMIÈRE", "PRISE."], caption: "L’ÉMOTION À LA SOURCE", sticker: ["TAKE", "01"], motif: "tape" },
  "/mixage": { serial: "02 / MIX", accent: "#a5d8b8", hue: "34deg", title: ["CHAQUE", "DÉTAIL."], caption: "LAISSE TON SON RESPIRER", sticker: ["IN THE", "MIX"], motif: "tracks" },
  "/mastering": { serial: "03 / MASTER", accent: "#d2b5ec", hue: "195deg", title: ["DERNIER", "ÉCLAT."], caption: "PRÊT À PRENDRE LE LARGE", sticker: ["SIDE", "A"], motif: "record" },
  "/production-musicale": { serial: "04 / CREATE", accent: "#f0b587", hue: "310deg", title: ["L’IDÉE", "PREND VIE."], caption: "DU PREMIER MOTIF AU MORCEAU", sticker: ["OPEN", "LOOP"], motif: "tracks" },
  "/tarifs-studio": { serial: "05 / SESSION", accent: "#e5f04a", hue: "0deg", title: ["PLACE", "AU SON."], caption: "LE PROJET AVANT TOUT", sticker: ["CAVE", "PASS"], motif: "notes" },
  "/faq": { serial: "06 / ANSWERS", accent: "#a7d1e9", hue: "115deg", title: ["ON EN", "PARLE."], caption: "CHAQUE QUESTION A SA PLACE", sticker: ["LET’S", "TALK"], motif: "tape" },
  "/a-propos": { serial: "07 / ORIGINS", accent: "#dadd9e", hue: "0deg", title: ["DEPUIS", "LA CAVE."], caption: "GENÈVE / ESPRIT INDÉPENDANT", sticker: ["MTNR", "GVA"], motif: "record" },
  "/guides": { serial: "08 / FIELD NOTES", accent: "#e5f04a", hue: "0deg", title: ["NOTES", "DE STUDIO."], caption: "DES REPÈRES POUR CRÉER", sticker: ["VOL.", "01"], motif: "notes" },
  "/guides/preparer-session-enregistrement": { serial: "09 / BEFORE REC", accent: "#f0b98b", hue: "310deg", title: ["AVANT", "LA PRISE."], caption: "ENTRER EN CABINE, L’ESPRIT LIBRE", sticker: ["READY", "REC"], motif: "tape" },
  "/guides/exporter-pistes-mixage": { serial: "10 / TRACKS", accent: "#a5d8b8", hue: "34deg", title: ["PISTE", "PAR PISTE."], caption: "CHAQUE SON À SA PLACE", sticker: ["SEND", "WAV"], motif: "tracks" },
  "/guides/difference-mixage-mastering": { serial: "11 / TWO STEPS", accent: "#d2b5ec", hue: "195deg", title: ["DEUX", "REGARDS."], caption: "LE DÉTAIL. PUIS L’ENSEMBLE.", sticker: ["MIX", "+ MSTR"], motif: "record" },
  "/guides/preparer-sortie-single-ep": { serial: "12 / RELEASE", accent: "#eecb85", hue: "330deg", title: ["LE SON", "S’ENVOLE."], caption: "DE LA CAVE AUX OREILLES", sticker: ["PLAY", "IT"], motif: "notes" },
};

const levels = [36, 72, 49, 91, 62, 44, 80, 100, 52, 73, 42, 86, 58, 30, 65];
const trackWidths = [79, 58, 92, 66];

function SceneWave() {
  return <div className="editorial-scene__wave">{levels.map((level, index) => <i key={index} className="editorial-scene__level" style={{ "--level": `${level}%`, "--delay": `${index * -.17}s` } as CSSProperties} />)}</div>;
}

function SceneMotif({ motif }: { motif: SceneMotif }) {
  if (motif === "tape") return <div className="editorial-scene__motif editorial-scene__motif--tape">
    <div className="editorial-scene__tape-shell"><div className="editorial-scene__tape-window"><div className="editorial-scene__reel"><i /><i /><i /></div><SceneWave /><div className="editorial-scene__reel editorial-scene__reel--right"><i /><i /><i /></div></div><span className="editorial-scene__tape-footer"><i /> ORIGINAL SESSION <i /></span></div>
  </div>;

  if (motif === "tracks") return <div className="editorial-scene__motif editorial-scene__motif--tracks">
    <div className="editorial-scene__track-head"><span>SESSION / 001</span><span>STÉRÉO</span></div>
    <div className="editorial-scene__tracks">{trackWidths.map((width, index) => <div className="editorial-scene__track" key={width}><span>0{index + 1}</span><div><i style={{ width: `${width}%`, "--delay": `${index * -.4}s` } as CSSProperties} /></div><b /></div>)}</div><i className="editorial-scene__playhead" />
  </div>;

  if (motif === "record") return <div className="editorial-scene__motif editorial-scene__motif--record"><div className="editorial-scene__mini-record"><div><StudioSymbol name="asterisk" /></div></div><div className="editorial-scene__record-note"><span>FACE A</span><SceneWave /><span>RAW SOUND.<br />REAL PEOPLE.</span></div></div>;

  return <div className="editorial-scene__motif editorial-scene__motif--notes"><div className="editorial-scene__notelines"><span>UNE IDÉE.</span><span>UN SIGNAL.</span><span>TON SON.</span></div><div className="editorial-scene__note-star"><StudioSymbol name="asterisk" /></div><span className="editorial-scene__pencil" /></div>;
}

/**
 * A tactile record-sleeve collage, built in CSS instead of a WebGL canvas.
 * All artwork is decorative; the surrounding page supplies accessible copy.
 * The parent motion hooks observe the stable frame. No pointer/touch events
 * are captured here, so the mobile torch and ordinary scrolling keep working.
 */
export function EditorialScene({ path }: { path: string }) {
  const theme = themes[path] ?? themes["/guides"];
  return <div className={`editorial-scene editorial-scene--${theme.motif}`} data-depth-scene data-ambient aria-hidden="true" style={{ "--scene-accent": theme.accent, "--scene-paint-hue": theme.hue } as CSSProperties}>
    <div className="editorial-scene__halo" />
    <div className="editorial-scene__paint"><UVPaintSplash eager sizes="(max-width: 700px) 100vw, 50vw" /></div>
    <div className="editorial-scene__orbit editorial-scene__orbit--one" /><div className="editorial-scene__orbit editorial-scene__orbit--two" />
    <div className="editorial-scene__floor" />
    <div className="editorial-scene__rig"><div className="editorial-scene__float">
      <div className="editorial-scene__backsheet"><span>ARCHIVES / MTNR STUDIO</span><i /></div>
      <div className="editorial-scene__record"><div className="editorial-scene__record-grooves" /><div className="editorial-scene__record-label"><span>MTNR</span><i /><span>FACE B</span></div></div>
      <div className="editorial-scene__sleeve"><div className="editorial-scene__spine" /><div className="editorial-scene__cover">
        <div className="editorial-scene__cover-top"><span>MTNR<span>.</span></span><span>{theme.serial}<StudioSymbol name="arrow-up-right" /></span></div>
        <div className="editorial-scene__headline"><span>{theme.title[0]}</span><span>{theme.title[1]}</span></div>
        <SceneMotif motif={theme.motif} />
        <div className="editorial-scene__cover-bottom"><span>GENÈVE<br />CAVE STUDIO</span><span className="editorial-scene__barcode" /><span>INDÉPENDANT<br />PAR NATURE</span></div>
      </div></div>
      <div className="editorial-scene__sticker"><span>{theme.sticker[0]}</span><span>{theme.sticker[1]}</span></div>
      <div className="editorial-scene__ticket"><span>FRÉQUENCE MTNR</span><span>LE SON<br /><b>SE VIT.</b></span><StudioSymbol name="arrow-up-right" /></div>
    </div></div>
    <div className="editorial-scene__star-wrap"><div className="editorial-scene__star"><StudioSymbol name="asterisk" /></div></div>
    <div className="editorial-scene__coordinates"><span>GVA</span><span>CH / FR</span></div>
    <div className="editorial-scene__caption"><span>{theme.caption}</span><StudioSymbol name="arrow-left-right" /></div>
  </div>;
}
