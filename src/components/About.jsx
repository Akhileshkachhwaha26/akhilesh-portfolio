import { motion } from "framer-motion";
import StatCard from "./StatCard.jsx";

export default function About() {
  return (
    <section
      id="about"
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
          <div className="section-title">About Me</div>
          <p className="section-sub">Passion meets purpose</p>
        </motion.div>

        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, marginBottom: "1.25rem", fontSize: "0.97rem" }}>
              I'm a <strong style={{ color: "var(--accent-soft)" }}>third-year B.Tech student</strong> specializing
              in Artificial Intelligence &amp; Machine Learning at Shri Ram Institute of Technology, Jabalpur —
              maintaining a <strong style={{ color: "var(--accent-soft)" }}>CGPA of 8.0/10</strong>.
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, marginBottom: "1.25rem", fontSize: "0.97rem" }}>
              My work spans deep learning systems, NLP-powered applications, and EdTech platforms. I've competed in
              national hackathons, earned a <strong style={{ color: "var(--accent-soft)" }}>Cisco All-India Rank 1</strong>,
              and serve as a <strong style={{ color: "var(--accent-soft)" }}>Google Student Ambassador</strong>.
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, fontSize: "0.97rem" }}>
              Outside of code, I'm driven by the intersection of AI and social impact — especially in rural
              education and mental health access.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: "1.75rem", flexWrap: "wrap" }}>
              {["Leadership", "Public Speaking", "Teamwork", "Social Media Marketing"].map((s) => (
                <span
                  key={s}
                  style={{
                    padding: "5px 14px",
                    background: "var(--bg-tint)",
                    border: "1px solid var(--border-medium)",
                    borderRadius: 99,
                    fontSize: "0.78rem",
                    color: "var(--accent-soft)",
                    fontWeight: 600,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <StatCard value={3} label="Projects Built" />
            <StatCard value={5} label="Certifications" />
            <StatCard value={6} label="Achievements" />
            <StatCard value={8} label="CGPA" suffix="/10" />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
