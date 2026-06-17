import { motion } from "framer-motion";
import { useCounter } from "../hooks.js";

export default function StatCard({ value, label, suffix = "+" }) {
  const [count, ref] = useCounter(value);
  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -4 }}
      style={{
        textAlign: "center",
        padding: "1.5rem",
        background: "var(--bg-tint)",
        borderRadius: 16,
        border: "1px solid var(--border-medium)",
      }}
    >
      <div
        style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {count}
        {suffix}
      </div>
      <div
        style={{
          fontSize: "0.85rem",
          color: "var(--text-muted)",
          marginTop: 4,
          fontWeight: 500,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}
