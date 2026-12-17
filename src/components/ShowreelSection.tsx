import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Film, Clapperboard, ArrowUpRight, X } from "lucide-react";
import movieReelThumb from "../assets/images/showreel_movie_vfx_1795517968243.jpg";
import commercialReelThumb from "../assets/images/showreel_commercial_vfx_1795517970016.jpg";

export type ShowreelId = "movie" | "commercial";

export interface ShowreelItem {
  id: ShowreelId;
  index: string;
  label: string;
  shortLabel: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  resolution: string;
  aspectRatio: string;
  year: string;
  disciplines: string[];
  /** Replace with your Vimeo/YouTube embed URL or a local file path like "/assets/showreels/movie-reel.mp4" */
  videoUrl: string;
  thumbnail: string;
}

export const SHOWREELS: ShowreelItem[] = [
  {
    id: "movie",
    index: "01",
    label: "Movie Showreel",
    shortLabel: "Movie Reel",
    category: "Feature Film & Cinema",
    title: "Movie Showreel",
    description:
      "Large-scale Houdini destruction, volumetric pyro, digital matte extensions, and photoreal deep compositing crafted for theatrical features.",
    duration: "02:45",
    resolution: "4K DCI",
    aspectRatio: "2.39:1 Scope",
    year: "2025 – 2026",
    disciplines: ["Houdini Pyro & RBD", "Environment FX", "Deep Compositing"],
    videoUrl: "https://player.vimeo.com/video/937771636?autoplay=1",
    thumbnail: movieReelThumb,
  },
  {
    id: "commercial",
    index: "02",
    label: "Commercial Showreel",
    shortLabel: "Commercial Reel",
    category: "Advertising & Brand Films",
    title: "Commercial Showreel",
    description:
      "High-speed fluid dynamics, automotive lookdev, luxury product CGI, and seamless clean-plate finishing built for global brand campaigns.",
    duration: "01:50",
    resolution: "4K UHD",
    aspectRatio: "16:9 Master",
    year: "2025 – 2026",
    disciplines: ["FLIP Fluid FX", "Automotive Lookdev", "Product CGI"],
    videoUrl: "https://player.vimeo.com/video/1256153931?autoplay=1",
    thumbnail: commercialReelThumb,
  },
];

const isDirectVideoFile = (url: string) =>
  /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);

interface ShowreelCardProps {
  reel: ShowreelItem;
  featured: boolean;
  onPlay: (id: ShowreelId) => void;
}

function ShowreelCard({ reel, featured, onPlay }: ShowreelCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onPlay(reel.id)}
        aria-label={`Play ${reel.title} (${reel.duration})`}
        className="relative w-full aspect-video overflow-hidden bg-[#111111] border border-white/10 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vfx-gold focus-visible:ring-offset-2 focus-visible:ring-offset-vfx-dark"
      >
        {!imgFailed ? (
          <img
            src={reel.thumbnail}
            alt={`${reel.title} still frame`}
            onError={() => setImgFailed(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80 transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-95"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1A1610] via-[#0F0F0F] to-[#080808] flex flex-col items-center justify-center gap-3">
            {reel.id === "movie" ? (
              <Film className="w-10 h-10 text-vfx-gold/60" />
            ) : (
              <Clapperboard className="w-10 h-10 text-vfx-gold/60" />
            )}
            <span className="font-mono text-xs text-white/50">{reel.title}</span>
          </div>
        )}

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 transition-opacity duration-300 group-hover:via-black/25" />

        {/* Center Play Affordance */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`${
              featured ? "w-24 h-24" : "w-20 h-20"
            } rounded-full border border-white/25 bg-black/30 backdrop-blur-sm flex items-center justify-center transition-transform duration-200 ease-out group-hover:scale-110 group-hover:border-vfx-gold/70`}
          >
            <div
              className={`${
                featured ? "w-16 h-16" : "w-14 h-14"
              } rounded-full bg-white text-black flex items-center justify-center transition-colors duration-200 group-hover:bg-vfx-gold`}
            >
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </div>
          </div>
        </div>

        {/* Bottom Frame Metadata Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-vfx-gold text-xs tracking-wider mb-1.5">
              {reel.index} · {reel.category}
            </p>
            <h3
              className={`${
                featured ? "text-2xl md:text-4xl" : "text-2xl md:text-3xl"
              } font-bold tracking-tight text-white leading-tight`}
            >
              {reel.title}
            </h3>
          </div>
          <span className="font-mono text-xs tabular-nums text-white/80 whitespace-nowrap shrink-0">
            {reel.duration}
          </span>
        </div>
      </button>

      {/* Editorial Details Below Frame */}
      <div className="pt-6 flex flex-col gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-white/50 tabular-nums">
          <div className="flex items-center gap-2">
            <span>{reel.resolution}</span>
            <span aria-hidden="true">·</span>
            <span>{reel.aspectRatio}</span>
            <span aria-hidden="true">·</span>
            <span>{reel.year}</span>
          </div>
          <button
            type="button"
            onClick={() => onPlay(reel.id)}
            className="inline-flex items-center gap-1.5 text-white hover:text-vfx-gold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <span>Watch {reel.shortLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-sm text-white/65 leading-relaxed max-w-2xl">
          {reel.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/45">
          {reel.disciplines.map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

interface ShowreelSectionProps {
  onSelectReel: (id: ShowreelId) => void;
}

export function ShowreelSection({ onSelectReel }: ShowreelSectionProps) {
  const [viewFilter, setViewFilter] = useState<"all" | ShowreelId>("all");

  const visibleReels =
    viewFilter === "all"
      ? SHOWREELS
      : SHOWREELS.filter((reel) => reel.id === viewFilter);

  return (
    <section id="showreel" className="py-24 md:py-28 px-6 bg-vfx-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-6">
          <div>
            <h2 className="font-serif italic text-4xl md:text-5xl text-white mb-2">
              The Showreels
            </h2>
            <p className="text-white/55 text-sm font-mono tabular-nums">
              2025 – 2026 Collection · Feature Film &amp; Commercial VFX
            </p>
          </div>

          {/* Interactive Reel Filter Control */}
          <div
            role="tablist"
            aria-label="Showreel category filter"
            className="inline-flex items-center gap-1 p-1 bg-white/[0.04] border border-white/10 self-start md:self-auto"
          >
            {(
              [
                { id: "all", label: "Both Reels" },
                { id: "movie", label: "Movie" },
                { id: "commercial", label: "Commercial" },
              ] as const
            ).map((tab) => {
              const active = viewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setViewFilter(tab.id)}
                  className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-vfx-gold ${
                    active
                      ? "bg-vfx-gold text-black font-semibold"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={
            viewFilter === "all"
              ? "grid grid-cols-1 lg:grid-cols-2 gap-10"
              : "grid grid-cols-1 max-w-5xl mx-auto"
          }
        >
          {visibleReels.map((reel) => (
            <div key={reel.id} className="contents">
              <ShowreelCard
                reel={reel}
                featured={viewFilter !== "all"}
                onPlay={onSelectReel}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ShowreelModalProps {
  activeReelId: ShowreelId | null;
  onClose: () => void;
  onSwitchReel: (id: ShowreelId) => void;
}

export function ShowreelModal({
  activeReelId,
  onClose,
  onSwitchReel,
}: ShowreelModalProps) {
  const activeReel = SHOWREELS.find((reel) => reel.id === activeReelId) ?? null;

  return (
    <AnimatePresence>
      {activeReel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        >
          <div
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-6xl bg-[#0D0D0D] border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Modal Control Bar with Direct Movie / Commercial Reel Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#0A0A0A]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-vfx-gold whitespace-nowrap shrink-0">
                  {activeReel.index}
                </span>
                <h3 className="text-sm md:text-base font-semibold text-white truncate">
                  {activeReel.title}
                </h3>
                <span className="hidden sm:inline text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline font-mono text-xs text-white/50 tabular-nums whitespace-nowrap shrink-0">
                  {activeReel.resolution} · {activeReel.duration}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="inline-flex items-center gap-1 p-1 bg-white/[0.04] border border-white/10">
                  {SHOWREELS.map((reel) => {
                    const isCurrent = reel.id === activeReel.id;
                    return (
                      <button
                        key={reel.id}
                        type="button"
                        onClick={() => onSwitchReel(reel.id)}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                          isCurrent
                            ? "bg-vfx-gold text-black font-semibold"
                            : "text-white/65 hover:text-white"
                        }`}
                      >
                        {reel.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close showreel player"
                  className="w-9 h-9 border border-white/15 bg-white/5 flex items-center justify-center text-white hover:bg-vfx-gold hover:text-black hover:border-vfx-gold transition-colors duration-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 16:9 Video Stage */}
            <div className="relative w-full aspect-video bg-black">
              {isDirectVideoFile(activeReel.videoUrl) ? (
                <video
                  key={activeReel.id}
                  src={activeReel.videoUrl}
                  poster={activeReel.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  key={activeReel.id}
                  src={activeReel.videoUrl}
                  title={activeReel.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
