import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';

type TabletFrameProps = {
  title: string;
  videoId: string;
  liveUrl: string;
  className?: string;
};

function getThumb(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export default function TabletFrame({
  title,
  videoId,
  liveUrl,
  className = '',
}: TabletFrameProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`flex w-full flex-col items-center ${className}`}>
      {/* Tablet shell */}
      <div
        className="relative w-full max-w-[520px]"
        style={{
          filter: 'drop-shadow(0 28px 50px rgba(0,0,0,0.55))',
        }}
      >
        {/* Outer bezel */}
        <div className="rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#2a2a2e] via-[#1a1a1d] to-[#0f0f12] p-2.5 sm:rounded-[2.4rem] sm:p-3 md:rounded-[2.75rem] md:p-3.5">
          {/* Camera / speaker bar */}
          <div className="mb-2 flex items-center justify-center gap-2 sm:mb-2.5">
            <div className="h-1 w-10 rounded-full bg-white/10 sm:w-14" />
            <div className="h-1.5 w-1.5 rounded-full bg-white/20 ring-1 ring-white/10" />
          </div>

          {/* Screen */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-black sm:rounded-[1.5rem] md:rounded-[1.75rem]">
            {playing ? (
              <iframe
                title={`Vidéo — ${title}`}
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 h-full w-full"
                aria-label={`Lire la vidéo de ${title}`}
              >
                <img
                  src={getThumb(videoId)}
                  alt={`Aperçu vidéo ${title}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#0C0C0C] shadow-lg transition duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                    <Play className="ml-0.5 fill-current" size={28} />
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 right-3 truncate text-left text-xs font-medium uppercase tracking-wider text-white/90 sm:bottom-4 sm:left-4 sm:text-sm">
                  {title}
                </span>
              </button>
            )}
          </div>

          {/* Home indicator */}
          <div className="mt-2.5 flex justify-center sm:mt-3">
            <div className="h-1 w-16 rounded-full bg-white/15 sm:w-20" />
          </div>
        </div>
      </div>

      {/* Live link under tablet */}
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition hover:bg-[#D7E2EA]/10 sm:text-sm"
      >
        <ExternalLink size={14} />
        Voir le site
      </a>
    </div>
  );
}
