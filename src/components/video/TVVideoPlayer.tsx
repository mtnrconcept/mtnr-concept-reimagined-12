import { useEffect, useRef, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { TVPaginationControls } from "./TVPaginationControls";

interface Video { id: string; title: string; artist: string }

const videos: Video[] = [
  { id: "wQ4-2-Quhbw", title: "La tête sous l'eau", artist: "Allsix feat Aray" },
  { id: "OWnpKebQIYY", title: "L'élu", artist: "Aray" },
  { id: "5g4V0-Zt_9A", title: "Perdu", artist: "Aray" },
  { id: "MdKeBpQrDv0", title: "Si seulement", artist: "Allsix" },
  { id: "JAfLPn5Uj6g", title: "DLa tête dans les nuages", artist: "Maler" },
  { id: "2D2SSmbvGZI", title: "Tous les jours", artist: "Allsix" },
  { id: "pgBjz5xn0lI", title: "Boom chaka llaka", artist: "Hary-B feat Maler" }
];

export default function TVVideoPlayer() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const currentVideo = videos[currentVideoIndex];

  useEffect(() => {
    if (isPlaying) frameRef.current?.focus({ preventScroll: true });
  }, [isPlaying]);

  function selectVideo(index: number) {
    setIsPlaying(false);
    setCurrentVideoIndex(index);
  }

  return <div className="studio-video-player mx-auto my-10 max-w-4xl">
    <div className="overflow-hidden border border-white/20 bg-black">
      <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-stone-400">
        <span>MTNR / VIDÉOTHÈQUE</span><span>CLIP {String(currentVideoIndex + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}</span>
      </div>
      <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
        {isPlaying ? <iframe
          ref={frameRef}
          key={currentVideo.id}
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${currentVideo.id}?autoplay=1&controls=1&rel=0`}
          title={`${currentVideo.title} — ${currentVideo.artist}`}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        /> : <button type="button" className="group absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden text-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow-300"
          aria-label={`Lire le clip ${currentVideo.title}, par ${currentVideo.artist}`}
          onClick={() => setIsPlaying(true)}>
          <img src="/media/cave-spiral.webp" alt="" aria-hidden="true" width="900" height="506" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/20" />
          <span className="relative flex flex-col items-center gap-3 px-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-current transition-colors group-hover:bg-white/10 sm:h-20 sm:w-20" style={{ color: "var(--studio-signal, #ffd400)" }}><Play aria-hidden="true" size={24} fill="currentColor" /></span>
            <span className="font-mono text-xs uppercase tracking-widest text-white">Lire le clip</span>
            <span className="hidden text-sm text-stone-300 sm:block">{currentVideo.title}</span>
          </span>
        </button>}
      </div>
    </div>
    <div className="mb-5 mt-5 flex flex-wrap items-start justify-between gap-3">
      <div><h3 className="text-2xl leading-tight" style={{ color: "var(--studio-signal, #ffd400)" }}>{currentVideo.title}</h3><p className="mt-1 text-sm text-stone-400">{currentVideo.artist}</p></div>
      <a href={`https://www.youtube.com/watch?v=${currentVideo.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-xs text-stone-300 underline-offset-4 hover:underline" aria-label={`Ouvrir ${currentVideo.title} sur YouTube, nouvel onglet`}>Voir sur YouTube <ArrowUpRight size={14} aria-hidden="true" /></a>
    </div>
    <TVPaginationControls totalVideos={videos.length} currentIndex={currentVideoIndex}
      onPrevious={() => selectVideo((currentVideoIndex - 1 + videos.length) % videos.length)}
      onNext={() => selectVideo((currentVideoIndex + 1) % videos.length)} onSelect={selectVideo} />
  </div>;
}
