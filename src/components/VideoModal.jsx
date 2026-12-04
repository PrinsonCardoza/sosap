import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, X } from 'lucide-react';

const SLIDES = [
  {
    image: '/images/hero-refinery.jpg',
    caption: 'Established in 2009 — Serving the Oil, Gas & Petrochemical Sector',
  },
  {
    image: '/images/about-tanks.jpg',
    caption: 'Headquartered in the Eastern Province, Kingdom of Saudi Arabia',
  },
  {
    image: '/images/product-water.jpg',
    caption: 'Reliable Chemical Trading, Servicing & Manufacturing Solutions',
  },
];

export default function VideoModal({ isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setIsPlaying(true);
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return undefined;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 0.5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const slideIndex = Math.min(
    SLIDES.length - 1,
    Math.floor((progress / 100) * SLIDES.length)
  );
  const activeSlide = SLIDES[slideIndex];

  const handleTogglePlay = () => {
    if (progress >= 100) {
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-navy shadow-2xl ring-1 ring-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/sos-logo-mark.png"
              alt="SOS Logo"
              className="h-5 w-auto object-contain brightness-0 invert"
            />
            <h2 id="video-modal-title" className="text-sm font-semibold text-white">
              Saudi Oil Solutions — Corporate Overview
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 16:9 Corporate Video Player Viewport */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <img
            src={activeSlide.image}
            alt={activeSlide.caption}
            className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-linear ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />

          {/* Caption Overlay */}
          <div className="absolute bottom-14 left-5 right-5 sm:left-6 sm:right-6">
            <div className="mb-1.5 h-[2.5px] w-7 rounded-full bg-accent" />
            <p className="text-sm font-semibold text-white sm:text-base">
              {activeSlide.caption}
            </p>
          </div>

          {/* Interactive Controls Bar */}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-navy/80 px-4 py-2.5 backdrop-blur-sm">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white transition hover:bg-[#d41e2e]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-white" />
              )}
            </button>

            <div
              className="relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/25"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                setProgress(ratio * 100);
              }}
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-accent transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setProgress(0);
                setIsPlaying(true);
              }}
              aria-label="Restart overview"
              className="rounded p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
