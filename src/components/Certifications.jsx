import { motion } from "framer-motion";
import { CERTIFICATIONS } from "../data.js";

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">Certifications</div>
          <p className="section-sub">Verified credentials</p>
        </motion.div>

        <div className="grid-3">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4, borderColor: "var(--accent)" }}
              style={{
                background: "var(--bg-tint)",
                border: "1px solid var(--border-soft)",
                borderRadius: 16,
                padding: "1.5rem",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{cert.icon}</div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>{cert.title}</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: 600, marginBottom: 4 }}>{cert.org}</p>
              <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{cert.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
