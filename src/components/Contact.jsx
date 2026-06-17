import { motion } from "framer-motion";
import ContactForm from "./ContactForm.jsx";
import { SOCIAL_LINKS } from "../data.js";

export default function Contact() {
  return (
    <section id="contact" style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-soft)" }}>
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-title">Contact</div>
          <p className="section-sub">Let's build something amazing together</p>
        </motion.div>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "3rem", alignItems: "start" }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, marginBottom: "2rem", fontSize: "0.97rem" }}>
              Whether you're looking for a collaborator, intern, or just want to talk AI — I'm always open. Drop a
              message and I'll get back within 24 hours.
            </p>
            {[
              { icon: "📧", label: "Email", value: SOCIAL_LINKS.email, href: `mailto:${SOCIAL_LINKS.email}` },
              { icon: "📍", label: "Location", value: "Jabalpur, Madhya Pradesh", href: null },
              { icon: "📞", label: "Phone", value: "+91 7999766626", href: "tel:+917999766626" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.25rem" }}>
                <span
                  style={{
                    fontSize: "1.4rem",
                    width: 44,
                    height: 44,
                    background: "var(--bg-tint-strong)",
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </span>
                <div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {item.label}
                  </div>
                  {item.href ? (
                    <a href={item.href} style={{ color: "var(--accent-soft)", fontSize: "0.9rem", fontWeight: 500 }}>
                      {item.value}
                    </a>
                  ) : (
                    <div style={{ color: "var(--text-primary)", fontSize: "0.9rem" }}>{item.value}</div>
                  )}
                </div>
              </div>
            ))}
            <div style={{ marginTop: "2rem" }}>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Find me on
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {[
                  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, color: "#0ea5e9" },
                  { label: "GitHub", href: SOCIAL_LINKS.github, color: "#a5b4fc" },
                  { label: "Instagram", href: SOCIAL_LINKS.instagram, color: "#ec4899" },
                  { label: "Email", href: `mailto:${SOCIAL_LINKS.email}`, color: "#10b981" },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    whileHover={{ scale: 1.05 }}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 16px",
                      background: s.color + "15",
                      border: `1px solid ${s.color}30`,
                      borderRadius: 10,
                      color: s.color,
                      fontSize: "0.8rem",
                      fontWeight: 700,
                    }}
                  >
                    {s.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-soft)",
              borderRadius: 20,
              padding: "2rem",
            }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
