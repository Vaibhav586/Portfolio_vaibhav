"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { data } from "@/lib/data";
import { Users, Calendar, ChevronDown } from "lucide-react";

export default function Leadership() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="leadership" className="section-pad" style={{ background: "var(--paper-deep)" }}>
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 64 }}
        >
          <p className="eyebrow"><span className="eyebrow-dot" />Leadership</p>
          <h2 style={{ font: `600 clamp(44px,6vw,68px)/.98 var(--display)`, letterSpacing: "-.075em", color: "var(--ink)", margin: "0 0 12px" }}>
            <span style={{ color: "var(--red)" }}>Leadership</span> & Community
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--muted)" }}>Building communities and mentoring the next generation.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18, maxWidth: 900 }}>
          {data.leadership.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass"
              style={{ borderRadius: 4, overflow: "hidden", cursor: "pointer", border: "1px solid var(--line)" }}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div style={{ padding: "22px 24px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--ink)", marginBottom: 3 }}>{l.role}</h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--red)", fontWeight: 500 }}>{l.org}</p>
                  </div>
                  <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={18} style={{ color: "var(--muted)" }} />
                  </motion.div>
                </div>

                <div style={{ display: "flex", gap: 16, fontSize: "0.78rem", color: "var(--muted)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Calendar size={13} /> {l.duration}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Users size={13} /> {l.students} students
                  </span>
                </div>

                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ paddingTop: 16, marginTop: 16, borderTop: "1px solid var(--line)" }}>
                        <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: 16 }}>
                          {l.description}
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                          {[
                            { label: "Events", value: l.events, color: "var(--red)" },
                            { label: "Students", value: l.students, color: "var(--ink)" },
                          ].map(({ label, value, color }) => (
                            <div key={label} style={{ borderRadius: 4, padding: "12px", textAlign: "center", border: "1px solid var(--line)", background: "var(--paper)" }}>
                              <div style={{ fontSize: "1.5rem", fontWeight: 900, color }}>{value}</div>
                              <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: 2 }}>{label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
