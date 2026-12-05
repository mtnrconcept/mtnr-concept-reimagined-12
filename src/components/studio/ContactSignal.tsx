import { StudioSymbol } from "@/components/studio/StudioSymbol";
import type { CSSProperties } from "react";

const levels = [26, 47, 74, 43, 88, 64, 100, 72, 42, 84, 58, 34, 70, 48];

/** Decorative cassette: its reels and indicators are never interactive controls. */
export function ContactSignal() {
  return <div className="contact-signal" data-depth-scene data-ambient aria-hidden="true">
    <div className="contact-signal__orbit" />
    <div className="contact-signal__shadow" />
    <div className="contact-signal__stage"><div className="contact-signal__float">
      <div className="contact-signal__back" />
      <div className="contact-signal__edge"><span>MTNR / CAVE STUDIO</span><i /><i /></div>
      <div className="contact-signal__side" />
      <div className="contact-signal__face">
        <i className="contact-signal__screw contact-signal__screw--tl" /><i className="contact-signal__screw contact-signal__screw--tr" />
        <i className="contact-signal__screw contact-signal__screw--bl" /><i className="contact-signal__screw contact-signal__screw--br" />
        <div className="contact-signal__label">
          <div className="contact-signal__label-top"><strong>MTNR<span>.</span></strong><span>SIDE A / CONTACT</span></div>
          <div className="contact-signal__headline">PARLONS SON.</div>
          <div className="contact-signal__window">
            <div className="contact-signal__reel"><i /><i /><i /></div>
            <div className="contact-signal__tape"><span>LE SIGNAL PASSE</span><div className="contact-signal__meter">{levels.map((level, index) => <i key={index} style={{ "--contact-level": `${level}%`, "--contact-delay": `${index * -.19}s` } as CSSProperties} />)}</div><span>ⅠⅠⅠⅠⅠⅠⅠⅠⅠⅠⅠⅠⅠⅠⅠ</span></div>
            <div className="contact-signal__reel contact-signal__reel--right"><i /><i /><i /></div>
          </div>
          <div className="contact-signal__label-bottom"><span>UNE IDÉE À FAIRE TOURNER.</span><span>STÉRÉO <StudioSymbol name="arrow-up-right" /></span></div>
        </div>
        <div className="contact-signal__foot"><i /><span>INDÉPENDANT PAR NATURE</span><i /></div>
      </div>
    </div></div>
    <div className="contact-signal__caption"><span>FACE A / LA RENCONTRE</span><span>MTNR — 01</span></div>
  </div>;
}
