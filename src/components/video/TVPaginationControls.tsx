import { ArrowLeft, ArrowRight } from "lucide-react";

interface TVPaginationProps {
  totalVideos: number;
  currentIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export function TVPaginationControls({ totalVideos, currentIndex, onPrevious, onNext, onSelect }: TVPaginationProps) {
  return <nav aria-label="Sélection du clip" className="w-full">
    <div className="flex items-center justify-center gap-5">
      <button type="button" onClick={onPrevious} aria-label="Clip précédent" className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 text-stone-200 hover:border-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"><ArrowLeft size={17} aria-hidden="true" /></button>
      <span className="font-mono text-xs text-stone-400" aria-live="polite" aria-atomic="true">{currentIndex + 1} / {totalVideos}</span>
      <button type="button" onClick={onNext} aria-label="Clip suivant" className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 text-stone-200 hover:border-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"><ArrowRight size={17} aria-hidden="true" /></button>
    </div>
    <div className="mt-3 flex flex-wrap justify-center gap-2">
      {Array.from({ length: totalVideos }, (_, index) => <button type="button" key={index} onClick={() => onSelect(index)} aria-label={`Sélectionner le clip ${index + 1}`} aria-pressed={index === currentIndex}
        className={`min-h-[44px] min-w-[44px] border font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300 ${index === currentIndex ? "border-yellow-300 bg-yellow-300 text-black" : "border-white/15 text-stone-300 hover:border-yellow-300"}`}>
        {String(index + 1).padStart(2, "0")}
      </button>)}
    </div>
  </nav>;
}
