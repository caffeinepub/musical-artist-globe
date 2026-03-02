import { motion } from "motion/react";

export function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
    >
      {/* Spinning ring */}
      <div className="relative flex items-center justify-center mb-5">
        <div
          className="w-16 h-16 rounded-full animate-spin"
          style={{
            border: "2px solid rgba(255,255,255,0.05)",
            borderTopColor: "rgba(100, 180, 255, 0.7)",
            borderRightColor: "rgba(13, 148, 136, 0.5)",
          }}
        />
        <div
          className="absolute w-10 h-10 rounded-full animate-spin"
          style={{
            border: "1.5px solid rgba(255,255,255,0.03)",
            borderBottomColor: "rgba(225, 29, 72, 0.6)",
            animationDuration: "1.5s",
            animationDirection: "reverse",
          }}
        />
        <div
          className="absolute w-3 h-3 rounded-full"
          style={{
            background: "rgba(100, 180, 255, 0.6)",
            boxShadow: "0 0 12px rgba(100, 180, 255, 0.8)",
          }}
        />
      </div>
      <div
        className="text-sm font-medium tracking-widest uppercase"
        style={{ color: "rgba(100, 180, 255, 0.6)", letterSpacing: "0.2em" }}
      >
        Loading Artists
      </div>
      <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.2)" }}>
        Mapping the musical world…
      </div>
    </motion.div>
  );
}
