import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Artist } from "./backend.d";
import { EraLegend } from "./components/EraLegend";
import { GlobeScene } from "./components/Globe";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { YearRangeFilter } from "./components/YearRangeFilter";
import { SAMPLE_ARTISTS } from "./data/artists";
import { useGetArtists } from "./hooks/useQueries";

const YEAR_MIN = 1900;
const YEAR_MAX = 2050;

export default function App() {
  const [startYear, setStartYear] = useState(YEAR_MIN);
  const [endYear, setEndYear] = useState(YEAR_MAX);

  const { data: backendArtists, isLoading, isError } = useGetArtists();

  // Use backend data when available, fall back to sample data
  const allArtists: Artist[] = useMemo(() => {
    if (backendArtists && backendArtists.length > 0) return backendArtists;
    return SAMPLE_ARTISTS;
  }, [backendArtists]);

  const filteredArtists = useMemo(
    () =>
      allArtists.filter((a) => {
        const y = Number(a.birthYear);
        return y >= startYear && y <= endYear;
      }),
    [allArtists, startYear, endYear],
  );

  const handleYearChange = (start: number, end: number) => {
    setStartYear(start);
    setEndYear(end);
  };

  const currentYear = new Date().getFullYear();
  const footerUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <div
      className="w-screen h-screen overflow-hidden relative select-none"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #0a1330 0%, #050a14 60%, #020408 100%)",
      }}
    >
      {/* Subtle noise grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`,
          backgroundSize: "150px",
        }}
      />

      {/* Main Globe Canvas */}
      <div className="absolute inset-0 z-10">
        <AnimatePresence>
          {isLoading && <LoadingOverlay key="loading" />}
        </AnimatePresence>
        <GlobeScene
          artists={filteredArtists}
          isLoading={isLoading && !backendArtists}
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-0 left-0 right-0 z-30 flex items-start justify-between p-6"
      >
        {/* Title block */}
        <div>
          <h1
            className="font-display text-white leading-none"
            style={{ fontSize: "clamp(22px, 3vw, 34px)", fontStyle: "italic" }}
          >
            Musical Origins
          </h1>
          <p
            className="text-xs mt-1 tracking-widest uppercase"
            style={{ color: "rgba(100, 180, 255, 0.55)" }}
          >
            A Globe of Birth · 1900–2050
          </p>
        </div>

        {/* Controls hint */}
        <div
          className="hidden md:flex flex-col items-end gap-1 text-xs"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          <div className="flex items-center gap-1.5">
            <span
              className="px-1.5 py-0.5 rounded text-xs"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                fontFamily: "monospace",
                fontSize: 10,
              }}
            >
              drag
            </span>
            <span>rotate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="px-1.5 py-0.5 rounded text-xs"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                fontFamily: "monospace",
                fontSize: 10,
              }}
            >
              scroll
            </span>
            <span>zoom</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="px-1.5 py-0.5 rounded text-xs"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                fontFamily: "monospace",
                fontSize: 10,
              }}
            >
              hover
            </span>
            <span>info</span>
          </div>
        </div>
      </motion.header>

      {/* Artist count display — center floating */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={filteredArtists.length}
            initial={{ opacity: 0, y: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
            className="text-center"
          >
            <span
              className="text-2xl font-display font-bold"
              style={{ color: "rgba(100, 180, 255, 0.9)", fontStyle: "italic" }}
            >
              {filteredArtists.length}
            </span>
            <span
              className="text-xs ml-2"
              style={{
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.15em",
              }}
            >
              ARTISTS
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Error notification */}
      {isError && (
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 z-30 text-xs px-3 py-1.5 rounded-full"
          style={{
            background: "rgba(225, 29, 72, 0.15)",
            border: "1px solid rgba(225, 29, 72, 0.3)",
            color: "rgba(225, 29, 72, 0.9)",
          }}
        >
          Backend unavailable — displaying sample data
        </div>
      )}

      {/* Legend — top right */}
      <div className="absolute top-20 right-6 z-30">
        <EraLegend />
      </div>

      {/* Year range filter — bottom center */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-6 pb-4">
        <div className="max-w-3xl mx-auto">
          <YearRangeFilter
            startYear={startYear}
            endYear={endYear}
            visibleCount={filteredArtists.length}
            onChange={handleYearChange}
          />

          {/* Footer */}
          <div className="text-center mt-3">
            <a
              href={footerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs transition-colors"
              style={{ color: "rgba(255,255,255,0.2)" }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color =
                  "rgba(255,255,255,0.45)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "rgba(255,255,255,0.2)";
              }}
            >
              © {currentYear}. Built with ♥ using caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
