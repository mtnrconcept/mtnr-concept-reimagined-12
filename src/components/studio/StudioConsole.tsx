import { StudioSymbol } from "@/components/studio/StudioSymbol";
import type { CSSProperties } from "react";
import "@/styles/studio-console.css";

const channels = [
  { label: "KICK", gain: -36, tone: 24, pan: -10, fader: 35, level: 58 },
  { label: "BASS", gain: 18, tone: -26, pan: 8, fader: 46, level: 76 },
  { label: "VOX", gain: 34, tone: -12, pan: 0, fader: 24, level: 89 },
  { label: "KEYS", gain: -12, tone: 40, pan: -30, fader: 53, level: 46 },
  { label: "AUX", gain: 12, tone: -36, pan: 28, fader: 65, level: 36 },
  { label: "FX", gain: -28, tone: 8, pan: 18, fader: 42, level: 66 },
] as const;

function Knob({ angle, accent = false }: { angle: number; accent?: boolean }) {
  return <span className={`studio-console__knob${accent ? " studio-console__knob--accent" : ""}`}
    style={{ "--console-knob-angle": `${angle}deg` } as CSSProperties}><i /></span>;
}

function Meter({ side }: { side: "L" | "R" }) {
  return <div className={`studio-console__meter studio-console__meter--${side.toLowerCase()}`}>
    <div className="studio-console__meter-arc" />
    <div className="studio-console__meter-ticks">{[-52, -34, -17, 0, 17, 34, 52].map(angle =>
      <i key={angle} style={{ "--console-tick-angle": `${angle}deg` } as CSSProperties} />)}</div>
    <span className="studio-console__meter-unit">VU</span><span className="studio-console__meter-side">{side}</span>
    <i className="studio-console__meter-needle" /><i className="studio-console__meter-pivot" />
  </div>;
}

/** Decorative analog console; its controls never pretend to be interactive. */
export function StudioConsole({ className = "" }: { className?: string }) {
  return <div className={`studio-console ${className}`} data-depth-scene data-ambient aria-hidden="true">
    <div className="studio-console__ground" /><div className="studio-console__halo" />
    <div className="studio-console__rig"><div className="studio-console__float">
      <div className="studio-console__base" />
      <div className="studio-console__front"><span>MTNR / CAVE STUDIO</span><i /><i /><i /></div>
      <div className="studio-console__side" />
      <div className="studio-console__surface">
        <i className="studio-console__screw studio-console__screw--tl" /><i className="studio-console__screw studio-console__screw--tr" />
        <i className="studio-console__screw studio-console__screw--bl" /><i className="studio-console__screw studio-console__screw--br" />
        <div className="studio-console__header">
          <div className="studio-console__brand"><strong>MTNR<span>.</span></strong><span>ANALOG CONSOLE</span><div className="studio-console__routing"><i /> REC <b>/</b> MIX <b>/</b> MASTER</div></div>
          <div className="studio-console__meters"><Meter side="L" /><Meter side="R" /></div>
        </div>
        <div className="studio-console__channels">
          {channels.map((channel, index) => <div key={channel.label} className="studio-console__channel"
            style={{ "--console-fader": `${channel.fader}%`, "--console-level": `${channel.level}%`, "--console-delay": `${index * -0.37}s` } as CSSProperties}>
            <div className="studio-console__channel-head"><span>0{index + 1}</span><i /></div>
            <div className="studio-console__eq"><Knob angle={channel.gain} accent /><Knob angle={channel.tone} /><Knob angle={channel.pan} /></div>
            <div className="studio-console__lane"><div className="studio-console__track"><i className="studio-console__fader" /></div><div className="studio-console__led-meter"><i /></div></div>
            <span className="studio-console__channel-label">{channel.label}</span>
          </div>)}
          <div className="studio-console__channel studio-console__channel--master" style={{ "--console-fader": "30%", "--console-level": "82%", "--console-delay": "-1.1s" } as CSSProperties}>
            <div className="studio-console__channel-head"><span>MAIN</span><i /></div>
            <div className="studio-console__eq studio-console__eq--master"><Knob angle={-16} accent /><div className="studio-console__stereo"><span>L</span><i /><i /><span>R</span></div><span className="studio-console__master-line" /></div>
            <div className="studio-console__lane"><div className="studio-console__track"><i className="studio-console__fader studio-console__fader--master" /></div><div className="studio-console__led-meter"><i /></div></div>
            <span className="studio-console__channel-label">MASTER</span>
          </div>
        </div>
      </div>
    </div></div>
    <div className="studio-console__caption"><span>LE SIGNAL À LA SOURCE.</span><span>REC / MIX / MASTER <StudioSymbol name="arrow-up-right" /></span></div>
  </div>;
}
