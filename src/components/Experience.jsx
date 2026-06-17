import { motion } from "framer-motion";
import { EXPERIENCE } from "../data.js";

export default function Experience() {
  return (
    <section id="experience">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">Experience</div>
          <p className="section-sub">Roles &amp; responsibilities</p>
        </motion.div>

        <div style={{ position: "relative", paddingLeft: "2rem", borderLeft: "2px solid var(--border-medium)" }}>
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ position: "relative", marginBottom: "2.5rem", paddingLeft: "1.5rem" }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "-2.65rem",
                  top: 4,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: exp.color,
                  border: "3px solid var(--bg-primary)",
                }}
              />
              <div
                style={{
                  background: "var(--bg-tint)",
                  border: "1px solid var(--border-soft)",
                  borderRadius: 16,
                  padding: "1.5rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                  <h3 className="font-display" style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {exp.icon} {exp.role}
                  </h3>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: exp.color,
                      background: exp.color + "15",
                      padding: "3px 12px",
                      borderRadius: 99,
                      fontWeight: 700,
                    }}
                  >
                    {exp.year}
                  </span>
                </div>
                <p style={{ color: "var(--accent-soft)", fontSize: "0.85rem", fontWeight: 600, marginBottom: 8 }}>{exp.org}</p>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.87rem", lineHeight: 1.7 }}>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
