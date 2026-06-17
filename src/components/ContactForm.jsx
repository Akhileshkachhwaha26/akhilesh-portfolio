import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim() || form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleChange = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    // Replace this timeout with a real API call (e.g. EmailJS, Formspree, or your backend)
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const inputStyle = (key) => ({
    width: "100%",
    padding: "12px 16px",
    background: "var(--bg-tint)",
    border: `1px solid ${errors[key] ? "var(--danger)" : "var(--border-medium)"}`,
    borderRadius: 12,
    color: "var(--text-primary)",
    fontSize: "0.9rem",
    outline: "none",
    fontFamily: "inherit",
    boxSizing: "border-box",
  });

  const labelStyle = {
    display: "block",
    fontSize: "0.8rem",
    color: "var(--text-muted)",
    marginBottom: 6,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1.25rem" }}>
        <div style={{ marginBottom: "1.25rem" }}>
          <label style={labelStyle}>Name</label>
          <input type="text" value={form.name} onChange={handleChange("name")} style={inputStyle("name")} />
          {errors.name && <p style={{ color: "var(--danger)", fontSize: "0.75rem", marginTop: 4 }}>{errors.name}</p>}
        </div>
        <div style={{ marginBottom: "1.25rem" }}>
          <label style={labelStyle}>Email</label>
          <input type="email" value={form.email} onChange={handleChange("email")} style={inputStyle("email")} />
          {errors.email && <p style={{ color: "var(--danger)", fontSize: "0.75rem", marginTop: 4 }}>{errors.email}</p>}
        </div>
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <label style={labelStyle}>Subject</label>
        <input type="text" value={form.subject} onChange={handleChange("subject")} style={inputStyle("subject")} />
        {errors.subject && <p style={{ color: "var(--danger)", fontSize: "0.75rem", marginTop: 4 }}>{errors.subject}</p>}
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <label style={labelStyle}>Message</label>
        <textarea
          rows={5}
          value={form.message}
          onChange={handleChange("message")}
          style={{ ...inputStyle("message"), resize: "vertical" }}
        />
        {errors.message && <p style={{ color: "var(--danger)", fontSize: "0.75rem", marginTop: 4 }}>{errors.message}</p>}
      </div>

      <motion.button
        whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
        whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
        type="submit"
        disabled={status === "sending" || status === "sent"}
        style={{
          width: "100%",
          padding: "14px",
          background: status === "sent" ? "var(--success)" : "linear-gradient(135deg,var(--accent),var(--accent-2))",
          border: "none",
          borderRadius: 12,
          color: "#fff",
          fontSize: "1rem",
          fontWeight: 700,
          cursor: status === "sent" ? "default" : "pointer",
          transition: "background 0.3s",
        }}
      >
        {status === "sending" ? "Sending..." : status === "sent" ? "✓ Message Sent!" : "Send Message →"}
      </motion.button>

      <style>{`
        @media (max-width: 560px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}
