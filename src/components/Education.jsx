import { motion } from "framer-motion";
import { EDUCATION } from "../data.js";

export default function Education() {
  return (
    <section
      id="education"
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
          <div className="section-title">Education</div>
          <p className="section-sub">Academic journey</p>
        </motion.div>

        <div style={{ position: "relative", paddingLeft: "2rem", borderLeft: "2px solid var(--border-medium)" }}>
          {EDUCATION.map((edu, i) => (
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
                  background: edu.color,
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
                    {edu.icon} {edu.degree}
                  </h3>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: edu.color,
                      background: edu.color + "15",
                      padding: "3px 12px",
                      borderRadius: 99,
                      fontWeight: 700,
                    }}
                  >
                    {edu.year}
                  </span>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.87rem", marginBottom: 4 }}>{edu.school}</p>
                <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--success)" }}>{edu.grade}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
