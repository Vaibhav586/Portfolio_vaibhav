"use client";
import { motion } from "framer-motion";
import { data } from "@/lib/data";
import { BookOpen, Download, ExternalLink } from "lucide-react";

export default function Research() {
  return (
    <section id="research" className="section-pad" style={{ background: "var(--paper)" }}>
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 64 }}
        >
          <p className="eyebrow"><span className="eyebrow-dot" />Research</p>
          <h2 style={{ font: `600 clamp(44px,6vw,68px)/.98 var(--display)`, letterSpacing: "-.075em", color: "var(--ink)", margin: "0 0 12px" }}>
            Research & <span style={{ color: "var(--red)" }}>Publications</span>
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--muted)" }}>Peer-reviewed contributions to AI research.</p>
        </motion.div>

        {data.research.map((paper, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="glass"
            style={{
              borderRadius: 4, padding: 36, maxWidth: 800,
              border: "1px solid var(--line)",
              marginBottom: 24,
            }}
          >
            {/* Top row */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "5px 14px", borderRadius: 999,
                background: "rgba(236,77,54,.08)", border: "1px solid rgba(236,77,54,.2)",
                color: "var(--red)", fontSize: "0.75rem", fontWeight: 700,
              }}>
                <BookOpen size={12} /> {paper.conference}
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "var(--mono)" }}>{paper.year}</span>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--red)" }}>{paper.citations}</span>
                <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>citations</span>
              </div>
            </div>

            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1.35, marginBottom: 14 }}>
              {paper.title}
            </h3>
            <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.75, marginBottom: 20 }}>
              {paper.abstract}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {paper.tags.map(tag => (
                <span key={tag} style={{
                  fontSize: "0.72rem", padding: "3px 12px", borderRadius: 999,
                  background: "transparent", border: "1px solid var(--line)",
                  color: "var(--muted)", fontWeight: 500,
                }}>{tag}</span>
              ))}
            </div>

            {/* Footer */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 20, borderTop: "1px solid var(--line)", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.72rem", fontFamily: "var(--mono)", color: "var(--muted)" }}>DOI: {paper.doi}</span>
              <div style={{ display: "flex", gap: 10, marginLeft: "auto" }}>
                <button className="glass" style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "8px 14px", borderRadius: 999, border: "1px solid var(--line)",
                  fontSize: "0.78rem", color: "var(--muted)", cursor: "pointer", fontWeight: 500,
                }}>
                  <Download size={13} /> PDF
                </button>
                <button style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "8px 14px", borderRadius: 999, border: "1px solid rgba(236,77,54,.25)",
                  background: "rgba(236,77,54,.06)",
                  fontSize: "0.78rem", color: "var(--red)", cursor: "pointer", fontWeight: 600,
                }}>
                  <ExternalLink size={13} /> IEEE
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
