import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "../hooks.js";

export default function ScrollIndicators() {
  const { scrollPct, showTop } = useScrollProgress();

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: 3,
          width: `${scrollPct}%`,
          background: "linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))",
          zIndex: 9999,
          transition: "width 0.1s",
        }}
      />
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            style={{
              position: "fixed",
              bottom: 24,
              right: 24,
              width: 46,
              height: 46,
              background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
              border: "none",
              borderRadius: "50%",
              color: "#fff",
              fontSize: "1.2rem",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
              zIndex: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
