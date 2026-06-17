import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "../data.js";

export default function Navbar({ active, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 3,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: "var(--bg-card)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border-soft)",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "0 1.5rem",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          className="font-display"
          style={{
            fontWeight: 800,
            fontSize: "1.2rem",
            background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            cursor: "pointer",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          AK.
        </div>

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                padding: "6px 13px",
                background: active === link ? "var(--bg-tint-strong)" : "transparent",
                border: active === link ? "1px solid var(--border-medium)" : "1px solid transparent",
                borderRadius: 99,
                color: active === link ? "var(--accent-soft)" : "var(--text-secondary)",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {link}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1px solid var(--border-medium)",
              background: "var(--bg-tint)",
              color: "var(--text-primary)",
              cursor: "pointer",
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <a
            href="mailto:akhileshkachhwaha2605@gmail.com"
            className="hire-btn"
            style={{
              padding: "8px 18px",
              background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
              borderRadius: 99,
              color: "#fff",
              fontSize: "0.82rem",
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            Hire Me
          </a>
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              display: "none",
              width: 36,
              height: 36,
              border: "1px solid var(--border-medium)",
              borderRadius: 8,
              background: "var(--bg-tint)",
              color: "var(--text-primary)",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mobile-nav"
            style={{
              overflow: "hidden",
              borderTop: "1px solid var(--border-soft)",
              background: "var(--bg-card)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", padding: "0.5rem 1.5rem 1rem" }}>
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  style={{
                    padding: "10px 0",
                    background: "transparent",
                    border: "none",
                    textAlign: "left",
                    color: active === link ? "var(--accent-soft)" : "var(--text-secondary)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; align-items: center; justify-content: center; }
          .hire-btn { display: none; }
        }
      `}</style>
    </motion.nav>
  );
}
