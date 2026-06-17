export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-soft)", padding: "2rem 1.5rem", textAlign: "center" }}>
      <div
        className="font-display"
        style={{
          fontWeight: 800,
          fontSize: "1.5rem",
          background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "0.5rem",
        }}
      >
        Akhilesh Kachhwaha
      </div>
      <p style={{ color: "var(--text-faint)", fontSize: "0.82rem" }}>
        © {new Date().getFullYear()} · Built with React &amp; Framer Motion · AI/ML Engineer
      </p>
    </footer>
  );
}
