import { motion } from "motion/react";
import { useCallback, useRef } from "react";

interface YearRangeFilterProps {
  startYear: number;
  endYear: number;
  visibleCount: number;
  onChange: (start: number, end: number) => void;
}

const YEAR_MIN = 1900;
const YEAR_MAX = 2050;

function getYearFromPercent(pct: number): number {
  return Math.round(YEAR_MIN + pct * (YEAR_MAX - YEAR_MIN));
}

function getPercentFromYear(year: number): number {
  return (year - YEAR_MIN) / (YEAR_MAX - YEAR_MIN);
}

const ERA_MARKERS = [
  { year: 1900, label: "1900" },
  { year: 1940, label: "1940" },
  { year: 1970, label: "1970" },
  { year: 1990, label: "1990" },
  { year: 2020, label: "2020" },
  { year: 2050, label: "2050" },
];

const ERA_SEGMENTS = [
  { start: 1900, end: 1940, color: "#1a4a8a" },
  { start: 1940, end: 1970, color: "#0d9488" },
  { start: 1970, end: 1990, color: "#d97706" },
  { start: 1990, end: 2020, color: "#e11d48" },
  { start: 2020, end: 2050, color: "#7c3aed" },
];

export function YearRangeFilter({
  startYear,
  endYear,
  visibleCount,
  onChange,
}: YearRangeFilterProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const startPct = getPercentFromYear(startYear);
  const endPct = getPercentFromYear(endYear);

  const handleTrackClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const pct = Math.max(
        0,
        Math.min(1, (e.clientX - rect.left) / rect.width),
      );
      const year = getYearFromPercent(pct);

      // Move the nearer handle
      const distStart = Math.abs(year - startYear);
      const distEnd = Math.abs(year - endYear);

      if (distStart <= distEnd) {
        if (year < endYear) onChange(year, endYear);
      } else {
        if (year > startYear) onChange(startYear, year);
      }
    },
    [startYear, endYear, onChange],
  );

  const handleTrackKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const step = 5;
      if (e.key === "ArrowLeft") {
        onChange(Math.max(YEAR_MIN, startYear - step), endYear);
      } else if (e.key === "ArrowRight") {
        onChange(Math.min(endYear - step, startYear + step), endYear);
      }
    },
    [startYear, endYear, onChange],
  );

  const handleStartDrag = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      const track = trackRef.current;
      if (!track) return;

      const onMove = (ev: PointerEvent) => {
        const rect = track.getBoundingClientRect();
        const pct = Math.max(
          0,
          Math.min(1, (ev.clientX - rect.left) / rect.width),
        );
        const year = getYearFromPercent(pct);
        if (year < endYear) onChange(year, endYear);
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [endYear, onChange],
  );

  const handleEndDrag = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      const track = trackRef.current;
      if (!track) return;

      const onMove = (ev: PointerEvent) => {
        const rect = track.getBoundingClientRect();
        const pct = Math.max(
          0,
          Math.min(1, (ev.clientX - rect.left) / rect.width),
        );
        const year = getYearFromPercent(pct);
        if (year > startYear) onChange(startYear, year);
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [startYear, onChange],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full max-w-3xl mx-auto px-6 py-4 rounded-xl"
      style={{
        background: "rgba(8, 14, 30, 0.88)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-medium tracking-widest text-white/40 uppercase">
          Birth Year Range
        </div>
        <motion.div
          key={`${startYear}-${endYear}-${visibleCount}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs font-medium"
          style={{ color: "rgba(100, 180, 255, 0.9)" }}
        >
          {visibleCount} artist{visibleCount !== 1 ? "s" : ""} ·{" "}
          <span className="text-white/70">
            {startYear}–{endYear}
          </span>
        </motion.div>
      </div>

      {/* Era color segments (decorative bar) */}
      <div className="relative h-1.5 rounded-full mb-6 overflow-hidden">
        {ERA_SEGMENTS.map((seg) => {
          const left = getPercentFromYear(seg.start) * 100;
          const width =
            (getPercentFromYear(seg.end) - getPercentFromYear(seg.start)) * 100;
          return (
            <div
              key={seg.start}
              className="absolute top-0 h-full"
              style={{
                left: `${left}%`,
                width: `${width}%`,
                background: seg.color,
                opacity: 0.25,
              }}
            />
          );
        })}

        {/* Active range fill */}
        <div
          className="absolute top-0 h-full rounded-full"
          style={{
            left: `${startPct * 100}%`,
            width: `${(endPct - startPct) * 100}%`,
            background:
              "linear-gradient(90deg, #1a4a8a, #0d9488, #d97706, #e11d48, #7c3aed)",
            opacity: 0.8,
          }}
        />
      </div>

      {/* Track — interactive region */}
      <div
        ref={trackRef}
        className="relative h-10 cursor-pointer select-none"
        onClick={handleTrackClick}
        onKeyDown={handleTrackKeyDown}
        aria-label="Year range selector"
        style={{ userSelect: "none" }}
      >
        {/* Background track */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />

        {/* Active track */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-1 rounded-full pointer-events-none"
          style={{
            left: `${startPct * 100}%`,
            width: `${(endPct - startPct) * 100}%`,
            background: "rgba(100, 180, 255, 0.4)",
          }}
        />

        {/* Era marker ticks */}
        {ERA_MARKERS.map(({ year, label }) => {
          const pct = getPercentFromYear(year);
          return (
            <div
              key={year}
              className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ left: `${pct * 100}%` }}
            >
              <div
                className="w-px h-3 -translate-y-1/2"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  marginLeft: "-0.5px",
                }}
              />
              <div
                className="absolute text-xs -translate-x-1/2 mt-4"
                style={{
                  color: "rgba(255,255,255,0.3)",
                  fontSize: "10px",
                  fontFamily: "monospace",
                  top: "50%",
                  left: "50%",
                }}
              >
                {label}
              </div>
            </div>
          );
        })}

        {/* Start Handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 z-10"
          style={{
            left: `${startPct * 100}%`,
            transform: "translate(-50%, -50%)",
          }}
          onPointerDown={handleStartDrag}
        >
          <div
            className="w-5 h-5 rounded-full cursor-grab active:cursor-grabbing transition-shadow"
            style={{
              background: "#1a4a8a",
              border: "2px solid rgba(100, 180, 255, 0.8)",
              boxShadow: "0 0 10px rgba(26, 74, 138, 0.6)",
            }}
          />
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-medium px-1.5 py-0.5 rounded whitespace-nowrap"
            style={{
              background: "#1a4a8a",
              color: "rgba(180, 220, 255, 1)",
              fontSize: "10px",
              fontFamily: "monospace",
            }}
          >
            {startYear}
          </div>
        </div>

        {/* End Handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 z-10"
          style={{
            left: `${endPct * 100}%`,
            transform: "translate(-50%, -50%)",
          }}
          onPointerDown={handleEndDrag}
        >
          <div
            className="w-5 h-5 rounded-full cursor-grab active:cursor-grabbing transition-shadow"
            style={{
              background: "#7c3aed",
              border: "2px solid rgba(160, 120, 255, 0.8)",
              boxShadow: "0 0 10px rgba(124, 58, 237, 0.6)",
            }}
          />
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-medium px-1.5 py-0.5 rounded whitespace-nowrap"
            style={{
              background: "#7c3aed",
              color: "rgba(220, 200, 255, 1)",
              fontSize: "10px",
              fontFamily: "monospace",
            }}
          >
            {endYear}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
