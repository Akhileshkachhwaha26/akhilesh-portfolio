import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "../data.js";

export default function Achievements() {
  return (
    <section
      id="achievements"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-soft)",
        borderBottom: "1px solid var(--border-soft)",
      }}
    >
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">Achievements</div>
          <p className="section-sub">Milestones &amp; recognition</p>
        </motion.div>

        <div className="grid-2">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                background: "var(--bg-tint)",
                border: "1px solid var(--border-soft)",
                borderRadius: 16,
                padding: "1.25rem",
              }}
            >
              <span style={{ fontSize: "2rem", flexShrink: 0 }}>{a.icon}</span>
              <div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>{a.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: 600, marginBottom: 2 }}>{a.org}</p>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{a.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
