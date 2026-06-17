import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "../data.js";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Hero({ scrollTo }) {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          top: "5%",
          right: "-10%",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
          bottom: "10%",
          left: "-5%",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(99,102,241,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      <div className="section hero-grid" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <div>
            <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp} style={{ marginBottom: "1rem" }}>
              <span
                style={{
                  fontSize: "0.78rem",
                  background: "var(--bg-tint-strong)",
                  color: "var(--accent-soft)",
                  padding: "5px 14px",
                  borderRadius: 99,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  border: "1px solid var(--border-medium)",
                }}
              >
                👋 Available for Internships &amp; Collabs
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={1}
              variants={fadeUp}
              className="font-display"
              style={{
                fontSize: "clamp(2.5rem, 7vw, 4.5rem)",
                fontWeight: 800,
                lineHeight: 1.05,
                marginBottom: "0.75rem",
              }}
            >
              <span style={{ color: "var(--text-primary)" }}>Akhilesh</span>
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg,var(--accent),var(--accent-2),var(--accent-3))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Kachhwaha
              </span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={2}
              variants={fadeUp}
              style={{ fontSize: "1.15rem", color: "var(--accent-soft)", fontWeight: 600, marginBottom: "1rem" }}
            >
              AI/ML Engineer · 3rd Year B.Tech · AIML Enthusiast
            </motion.p>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              style={{ color: "var(--text-muted)", maxWidth: 520, lineHeight: 1.8, marginBottom: "2rem" }}
            >
              Third-year B.Tech student specializing in AI &amp; ML — building intelligent systems, competing in
              hackathons, and crafting solutions that bridge cutting-edge research with real-world impact.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={4}
              variants={fadeUp}
              style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("Projects")}
                style={{
                  padding: "13px 28px",
                  background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
                  border: "none",
                  borderRadius: 12,
                  color: "#fff",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                View Projects →
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="/Akhilesh_Kachhwaha_Resume.pdf"
                download
                style={{
                  padding: "13px 28px",
                  background: "transparent",
                  border: "1px solid var(--border-medium)",
                  borderRadius: 12,
                  color: "var(--accent-soft)",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                ⬇ Resume
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  padding: "13px 16px",
                  background: "var(--bg-tint)",
                  border: "1px solid var(--border-soft)",
                  borderRadius: 12,
                  color: "var(--accent-soft)",
                  fontSize: "1.1rem",
                }}
              >
                in
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  padding: "13px 16px",
                  background: "var(--bg-tint)",
                  border: "1px solid var(--border-soft)",
                  borderRadius: 12,
                  color: "var(--accent-soft)",
                  fontSize: "1.1rem",
                }}
              >
                GH
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="float hero-avatar"
            style={{ position: "relative", flexShrink: 0 }}
          >
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: "50%",
                background: "linear-gradient(135deg,rgba(99,102,241,0.3),rgba(139,92,246,0.2))",
                border: "2px solid var(--border-medium)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "6rem",
                position: "relative",
              }}
            >
              🤖
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute",
                  inset: -12,
                  borderRadius: "50%",
                  border: "1px dashed var(--border-soft)",
                }}
              />
            </div>
            {[
              { label: "8.0 CGPA", color: "#10b981", top: "5%", right: "-15%" },
              { label: "AIR 1 🏆", color: "#f59e0b", bottom: "15%", left: "-15%" },
              { label: "AI/ML", color: "#6366f1", top: "50%", right: "-25%" },
            ].map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                style={{
                  position: "absolute",
                  top: b.top,
                  bottom: b.bottom,
                  left: b.left,
                  right: b.right,
                  background: b.color + "20",
                  border: `1px solid ${b.color}50`,
                  borderRadius: 10,
                  padding: "6px 12px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: b.color,
                  whiteSpace: "nowrap",
                }}
              >
                {b.label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .hero-grid > div { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .hero-avatar { justify-self: center; }
        }
      `}</style>
    </section>
  );
}
