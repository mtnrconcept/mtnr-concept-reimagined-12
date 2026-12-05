import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, MoveHorizontal, Pause, Play } from "lucide-react";
import UVText from "@/components/effects/UVText";
import { useArtistCarouselMotion } from "@/hooks/useArtistCarouselMotion";
import "@/styles/artist-carousel.css";

const artists = [
  { name: "U.D Sensei", slug: "sensei", role: "Production / MC", bio: "Producteur maudit, MC, boss du son MTNR. Beat sale, vision claire.", secretCode: "FANTOME-1" },
  { name: "Mairo", slug: "mairo", role: "Production / Artiste", bio: "Producteur de talent, artiste aux multiples casquettes, pas là pour rigoler.", secretCode: "FANTOME-2" },
  { name: "Nevzed", slug: "nevzed", role: "Rap / Écriture", bio: "Rappeur, groove noir, punchlines crasses, flow toujours under.", secretCode: "FANTOME-3" },
  { name: "Aray", slug: "aray", role: "Rap / Écriture", bio: "L’ombre du mic, plume acide, chronique la ruelle.", secretCode: "FANTOME-4" },
] as const;

const count = artists.length;
const wrap = (value: number) => ((value % count) + count) % count;
const number = (value: number) => String(value + 1).padStart(2, "0");
type OrbitStyle = CSSProperties & Record<`--${string}`, string | number>;
type DragStart = { id: number; x: number; y: number; artist: number | null };

/** Unbounded angles let the fourth-to-first transition keep its direction. */
const ArtistCarousel = memo(function ArtistCarousel({ torchActive, uvMode, torchDragging }: { torchActive: boolean; uvMode: boolean; torchDragging: boolean }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const motionRef = useArtistCarouselMotion({ paused });
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<DragStart | null>(null);
  const dragFrame = useRef(0);
  const dragAngle = useRef(0);
  const active = wrap(step);
  const selected = artists[active];
  const hidden = torchActive && !uvMode;
  const selectedName = active === 1 && hidden ? "Hidden Code" : selected.name;

  function announce(index: number) {
    const name = index === 1 && hidden ? "Hidden Code" : artists[index].name;
    setAnnouncement(`${name}, artiste ${index + 1} sur ${count}.`);
  }

  function select(index: number) {
    const delta = wrap(index - active);
    if (!delta) return;
    const shortest = delta > count / 2 ? delta - count : delta;
    setStep(current => current + shortest);
    announce(index);
  }

  function move(direction: number) {
    setStep(current => current + direction);
    announce(wrap(active + direction));
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    else if (event.key === "Home") { event.preventDefault(); select(0); }
    else if (event.key === "End") { event.preventDefault(); select(count - 1); }
  }

  const clearDrag = useCallback(() => {
    const start = dragStart.current;
    dragStart.current = null;
    if (dragFrame.current) cancelAnimationFrame(dragFrame.current);
    dragFrame.current = 0;
    stageRef.current?.style.setProperty("--carousel-drag", "0deg");
    if (stageRef.current) delete stageRef.current.dataset.dragging;
    if (start && stageRef.current?.hasPointerCapture(start.id)) stageRef.current.releasePointerCapture(start.id);
  }, []);

  // The long press gives the torch exclusive ownership, including a press that
  // began on a card. Short swipes still use the carousel's normal controls.
  useEffect(() => { if (torchDragging) clearDrag(); }, [torchDragging, clearDrag]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (torchDragging || !event.isPrimary || event.button !== 0) return;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-artist-index]");
    dragStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY, artist: card ? Number(card.dataset.artistIndex) : null };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function updateDrag(event: PointerEvent<HTMLDivElement>) {
    if (torchDragging) { clearDrag(); return; }
    const start = dragStart.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
      clearDrag();
      return;
    }
    if (Math.abs(dx) < 10) return;
    event.currentTarget.dataset.dragging = "true";
    dragAngle.current = Math.max(-7, Math.min(7, dx / 18));
    if (dragFrame.current || motionRef.current?.dataset.carouselMotion !== "true") return;
    dragFrame.current = requestAnimationFrame(() => {
      stageRef.current?.style.setProperty("--carousel-drag", `${dragAngle.current}deg`);
      dragFrame.current = 0;
    });
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    clearDrag();
    if (torchDragging) return;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) move(dx < 0 ? 1 : -1);
    else if (Math.hypot(dx, dy) < 10 && start.artist !== null) select(start.artist);
  }

  useEffect(() => () => { if (dragFrame.current) cancelAnimationFrame(dragFrame.current); }, []);

  return <div className="artist-carousel" ref={motionRef} role="region" aria-roledescription="carrousel" aria-label="Les artistes de la Cave" onKeyDown={handleKeys}>
    <div className="artist-carousel__topline studio-width">
      <p><span className="artist-carousel__live-dot" /> Le collectif <span className="artist-carousel__topline-extra">/ En suspension</span></p>
      <button type="button" className="artist-carousel__motion" onClick={() => setPaused(value => !value)} aria-label={paused ? "Animer la scène" : "Mettre l’animation en pause"}>
        {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}<span>{paused ? "Animer" : "Pause"}</span>
      </button>
    </div>
    <div className="artist-carousel__theatre">
    {/* Visual duplicates: accessible selection and full artist details live below,
        so the keyboard never focuses a card obscured by another 3D plane. */}
    <div className="artist-carousel__stage" ref={stageRef} data-carousel-viewport aria-hidden="true"
      onPointerDown={startDrag} onPointerMove={updateDrag} onPointerUp={finishDrag} onPointerCancel={clearDrag} onLostPointerCapture={clearDrag}>
      <div className="artist-carousel__backdrop">LA CAVE</div><div className="artist-carousel__aura" />
      <div className="artist-carousel__floor">
        <div className="artist-carousel__orbit-line artist-carousel__orbit-line--outer" /><div className="artist-carousel__orbit-line artist-carousel__orbit-line--inner" />
        <div className="artist-carousel__ground-shadow" />
        <span className="artist-carousel__orbit-mark artist-carousel__orbit-mark--left">+</span><span className="artist-carousel__orbit-mark artist-carousel__orbit-mark--right">+</span>
      </div>
      <div className="artist-carousel__perspective"><div className="artist-carousel__rig">
        {artists.map((artist, index) => {
          const relative = wrap(index - active);
          const depth = relative === 0 ? "front" : relative === 2 ? "back" : "side";
          const angle = (index - step) * (360 / count);
          const lean = relative === 1 ? -24 : relative === 3 ? 24 : 0;
          const masked = index === 1 && hidden;
          const name = masked ? "Hidden Code" : artist.name;
          const image = `/media/artist-${masked ? "anonymous" : artist.slug}`;
          const style: OrbitStyle = { "--orbit-angle": `${angle}deg`, "--face-angle": `${-angle + lean}deg`, "--card-lift": depth === "back" ? "-135px" : depth === "side" ? "-14px" : "0px", "--float-delay": `${index * -1.7}s` };
          return <div key={artist.slug} className="artist-carousel__card" data-depth={depth} data-artist-index={index} style={style}>
            <div className="artist-carousel__billboard"><div className="artist-carousel__levitate"><div className="artist-carousel__surface">
              <div className="artist-carousel__card-top"><span>MTNR — LE COLLECTIF</span><span>0{index + 1}</span></div>
              <div className="artist-carousel__portrait">
                <img src={`${image}.webp`} srcSet={`${image}-360.webp 360w, ${image}.webp ${masked ? 623 : 720}w`}
                  sizes="(max-width: 600px) 62vw, (max-width: 1000px) 30vw, 330px"
                  alt="" width="720" height="720" loading={index === 0 ? "eager" : "lazy"} decoding="async" draggable={false} />
                <span className="artist-carousel__portrait-sheen" />
              </div>
              <div className="artist-carousel__card-caption"><div><span>{masked ? "Identité cachée" : artist.role}</span><strong>{name}</strong></div><span className="artist-carousel__card-star"><StudioSymbol name="asterisk" /></span></div>
            </div></div></div>
          </div>;
        })}
      </div></div>
      <div className="artist-carousel__stage-foot studio-width"><span>01—04 / LES RÉSIDENTS</span><span><MoveHorizontal size={16} /> Glisse pour explorer</span></div>
    </div>
    <div className="artist-carousel__stage-controls studio-width">
      <button type="button" className="artist-carousel__arrow" aria-label="Artiste précédent" aria-controls="artist-carousel-detail" onClick={() => move(-1)}><ArrowLeft size={24} aria-hidden="true" /></button>
      <button type="button" className="artist-carousel__arrow" aria-label="Artiste suivant" aria-controls="artist-carousel-detail" onClick={() => move(1)}><ArrowRight size={24} aria-hidden="true" /></button>
    </div>
    </div>
    <div className="studio-width artist-carousel__interface">
      <div className="artist-carousel__detail-row">
        <div className="artist-carousel__detail" id="artist-carousel-detail" role="group" aria-roledescription="diapositive" aria-label={`${active + 1} sur ${count} : ${selectedName}`}>
          <div className="artist-carousel__identity"><p className="artist-carousel__index"><span>{number(active)}</span> / 04 <i /> {active === 1 && hidden ? "Identité cachée" : selected.role}</p><h2>{selectedName}<span>.</span></h2></div>
          <div className="artist-carousel__bio"><UVText key={selected.slug} text={active === 1 && torchActive ? "Trouve le code secret en enclenchant la lampe UV." : selected.bio}
            hiddenText={`CODE SECRET : ${selected.secretCode} • ACCÈS NIVEAU OMEGA • ARCHIVES CONFIDENTIELLES`} uvColor="#D946EF" textSize="artist-carousel__bio-copy" /></div>
        </div>
      </div>
      <div className="artist-carousel__selector" role="group" aria-label="Choisir un artiste">
        {artists.map((artist, index) => <button key={artist.slug} type="button" aria-label={`Mettre ${index === 1 && hidden ? "Hidden Code" : artist.name} au premier plan`}
          aria-pressed={active === index} aria-controls="artist-carousel-detail" onClick={() => select(index)}>
          <span className="artist-carousel__selector-index">{number(index)}</span><span>{index === 1 && hidden ? "Hidden Code" : artist.name}</span><span className="artist-carousel__selector-indicator" aria-hidden="true" />
        </button>)}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  </div>;
});

export default ArtistCarousel;
