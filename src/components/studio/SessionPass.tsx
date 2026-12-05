import { StudioSymbol } from "@/components/studio/StudioSymbol";
import type { CSSProperties } from "react";
import { studioLogo } from "@/lib/studio-brand";

/** Decorative session brief: never a reservation or a confirmation. */
export function SessionPass() {
  return <div className="booking-pass" data-depth-scene data-ambient aria-hidden="true">
    <div className="booking-pass__halo" /><div className="booking-pass__orbit" />
    <div className="booking-pass__rig"><div className="booking-pass__float">
      <div className="booking-pass__back" /><div className="booking-pass__edge" />
      <div className="booking-pass__face"><div className="booking-pass__main">
        <div className="booking-pass__brand"><img src={studioLogo} width="60" height="60" alt="" /><span>MTNR CONCEPT<br /><b>CAVE STUDIO</b></span><i /></div>
        <strong className="booking-pass__title">SESSION.</strong><span className="booking-pass__subtitle">TON IDÉE PREND SA PLACE.</span>
        <div className="booking-pass__wave">{[22,42,28,65,90,54,78,35,100,64,83,49,92,58,70,39,64,30,47,21].map((height, index) => <i key={index} style={{ "--pass-wave-height": `${height}%`, "--pass-wave-delay": `${index * -0.18}s` } as CSSProperties} />)}</div>
        <div className="booking-pass__baseline"><span>REC / MIX / MASTER</span><span>GENÈVE <StudioSymbol name="arrow-left-right" /> FRANCE</span></div>
      </div><div className="booking-pass__stub"><span>LA CAVE /</span><strong>04</strong><span>PROCHAINE<br />PRISE</span><i className="booking-pass__barcode" /></div></div>
      <div className="booking-pass__note"><span>UN PROJET EN TÊTE ?</span><strong>On lui fait<br />de la place.</strong><i><StudioSymbol name="arrow-up-right" /></i></div>
    </div></div><div className="booking-pass__caption"><span>DEMANDE EN PRÉPARATION.</span><span>LE BRIEF AVANT LA PRISE. <StudioSymbol name="arrow-up-right" /></span></div>
  </div>;
}
