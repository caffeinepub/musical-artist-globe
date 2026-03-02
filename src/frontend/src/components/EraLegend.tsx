import { motion } from "motion/react";

const SCALE_BARS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
];

const ERA_ITEMS = [
  {
    color: "#1a4a8a",
    label: "1900–1940",
    name: "Pre-War",
    glow: "rgba(26, 74, 138, 0.5)",
  },
  {
    color: "#0d9488",
    label: "1940–1970",
    name: "Mid-Century",
    glow: "rgba(13, 148, 136, 0.5)",
  },
  {
    color: "#d97706",
    label: "1970–1990",
    name: "Classic Rock",
    glow: "rgba(217, 119, 6, 0.5)",
  },
  {
    color: "#e11d48",
    label: "1990–2020",
    name: "Contemporary",
    glow: "rgba(225, 29, 72, 0.5)",
  },
  {
    color: "#7c3aed",
    label: "2020+",
    name: "New Gen",
    glow: "rgba(124, 58, 237, 0.5)",
  },
];

export function EraLegend() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex flex-col gap-1 rounded-xl p-4"
      style={{
        background: "rgba(8, 14, 30, 0.88)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        minWidth: 168,
      }}
    >
      <div className="text-xs font-medium tracking-widest text-white/35 uppercase mb-2">
        Era · Birth Year
      </div>

      {ERA_ITEMS.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.07 }}
          className="flex items-center gap-3 group"
        >
          {/* Spike visualization */}
          <div className="flex items-end" style={{ width: 16, height: 20 }}>
            <div
              className="w-1.5 rounded-sm"
              style={{
                height: `${40 + i * 16}%`,
                background: item.color,
                boxShadow: `0 0 6px ${item.glow}`,
                minHeight: 4,
                maxHeight: 18,
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium" style={{ color: item.color }}>
              {item.name}
            </span>
            <span
              className="text-xs"
              style={{
                color: "rgba(255,255,255,0.35)",
                fontFamily: "monospace",
                fontSize: 10,
              }}
            >
              {item.label}
            </span>
          </div>
        </motion.div>
      ))}

      {/* Altitude scale bar */}
      <div
        className="mt-3 pt-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div
          className="text-xs tracking-widest text-white/30 uppercase mb-2"
          style={{ fontSize: 9 }}
        >
          Spike Height = Birth Year
        </div>
        <div className="flex items-end gap-1">
          <span
            className="text-xs"
            style={{
              color: "rgba(255,255,255,0.3)",
              fontFamily: "monospace",
              fontSize: 9,
            }}
          >
            1900
          </span>
          <div className="flex-1 flex items-end gap-px h-6">
            {SCALE_BARS.map((i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${(i / 19) * 100}%`,
                  minHeight: 2,
                  background:
                    i < 4
                      ? "#1a4a8a"
                      : i < 10
                        ? "#0d9488"
                        : i < 14
                          ? "#d97706"
                          : i < 18
                            ? "#e11d48"
                            : "#7c3aed",
                  opacity: 0.8,
                }}
              />
            ))}
          </div>
          <span
            className="text-xs"
            style={{
              color: "rgba(255,255,255,0.3)",
              fontFamily: "monospace",
              fontSize: 9,
            }}
          >
            2050
          </span>
        </div>
      </div>
    </motion.div>
  );
}
