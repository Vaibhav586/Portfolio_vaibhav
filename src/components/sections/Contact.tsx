"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { data } from "@/lib/data";

const FIELDS = [
  { key: "name",    label: "What's your name?",           placeholder: "Your name…",              type: "text"     },
  { key: "email",   label: "What's your email?",          placeholder: "your@email.com",          type: "email"    },
  { key: "message", label: "What would you like to say?", placeholder: "Tell me about your project…", type: "textarea" },
] as const;

export default function Contact() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const next = async () => {
    if (step < FIELDS.length - 1) { setStep(s => s + 1); return; }
    setBusy(true);
    await new Promise(r => setTimeout(r, 1200));
    setBusy(false);
    setSent(true);
  };

  const cur = FIELDS[step];

  return (
    <section id="contact" className="section-pad" style={{ background: "var(--red)", color: "white", position: "relative", overflow: "hidden" }}>
      <div className="container-main" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>

          {/* Left */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p style={{ margin: "0 0 22px", color: "rgba(255,255,255,.72)", font: `500 10px var(--mono)`, letterSpacing: ".12em" }}>
              LET'S WORK TOGETHER
            </p>
            <h2 style={{ margin: 0, font: `600 clamp(58px,8vw,100px)/.88 var(--display)`, letterSpacing: "-.09em" }}>
              Let's <em style={{ color: "var(--lime)", fontStyle: "normal" }}>talk</em><span style={{ color: "var(--ink)" }}>.</span>
            </h2>
            <p style={{ maxWidth: 390, margin: "28px 0 0", color: "rgba(255,255,255,.8)", fontSize: 13, lineHeight: 1.7 }}>
              Have an opportunity, project, or just want to connect? I'm open to AI/ML roles and interesting collaborations.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 28 }}>
              <a href={`mailto:${data.email}`} className="button button-light">
                Email me <span style={{ fontSize: 16 }}>↗</span>
              </a>
              <a href={data.linkedin} target="_blank" rel="noopener noreferrer"
                style={{ paddingBottom: 6, borderBottom: "1px solid rgba(255,255,255,.55)", fontSize: 12, fontWeight: 600, color: "white" }}
              >
                LinkedIn <span style={{ marginLeft: 6 }}>↗</span>
              </a>
            </div>

            {/* Stamp */}
            <div style={{
              marginTop: 48, width: 160, height: 160,
              display: "grid", placeContent: "center",
              border: "1px solid rgba(255,255,255,.5)", borderRadius: "50%",
              transform: "rotate(12deg)",
              color: "rgba(255,255,255,.88)", font: `11px/1.4 var(--mono)`,
              letterSpacing: ".13em", textAlign: "center", position: "relative",
            }}>
              VAIBHAV · AI ENGINEER<br />SRMIST · 2026<br />OPEN TO WORK
              <span style={{ position: "absolute", right: 18, top: 20, color: "var(--lime)", fontSize: 25 }}>✳</span>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.25)", borderRadius: 4, padding: 48, textAlign: "center" }}
                >
                  <div style={{ fontSize: 40, marginBottom: 16 }}>✳</div>
                  <h3 style={{ font: `600 28px var(--display)`, letterSpacing: "-.05em", marginBottom: 8 }}>Message sent!</h3>
                  <p style={{ color: "rgba(255,255,255,.8)", fontSize: 13 }}>I'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.div key="form"
                  style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 4, padding: 32 }}
                >
                  {/* Previous answers */}
                  {FIELDS.slice(0, step).map(f => (
                    <div key={f.key} style={{ marginBottom: 16 }}>
                      <p style={{ font: `9px var(--mono)`, letterSpacing: ".1em", color: "rgba(255,255,255,.6)", marginBottom: 4 }}>{f.label.toUpperCase()}</p>
                      <p style={{ fontSize: 14, color: "white", fontWeight: 500 }}>{form[f.key]}</p>
                      <div style={{ height: 1, background: "rgba(255,255,255,.15)", marginTop: 12 }} />
                    </div>
                  ))}

                  {/* Current */}
                  <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <p style={{ font: `9px var(--mono)`, letterSpacing: ".1em", color: "rgba(255,255,255,.7)", marginBottom: 12 }}>
                      {cur.label.toUpperCase()}
                    </p>
                    <div style={{ display: "flex", gap: 10 }}>
                      {cur.type === "textarea" ? (
                        <textarea
                          value={form[cur.key]}
                          onChange={e => setForm(f => ({ ...f, [cur.key]: e.target.value }))}
                          placeholder={cur.placeholder}
                          rows={4}
                          onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) next(); }}
                          style={{
                            flex: 1, background: "rgba(255,255,255,.12)",
                            border: "1px solid rgba(255,255,255,.25)", borderRadius: 4,
                            padding: "12px 16px", fontSize: "0.88rem", color: "white",
                            outline: "none", resize: "none", fontFamily: "var(--body)",
                          }}
                        />
                      ) : (
                        <input
                          type={cur.type}
                          value={form[cur.key]}
                          onChange={e => setForm(f => ({ ...f, [cur.key]: e.target.value }))}
                          placeholder={cur.placeholder}
                          onKeyDown={e => { if (e.key === "Enter") next(); }}
                          style={{
                            flex: 1, background: "rgba(255,255,255,.12)",
                            border: "1px solid rgba(255,255,255,.25)", borderRadius: 4,
                            padding: "12px 16px", fontSize: "0.88rem", color: "white",
                            outline: "none", fontFamily: "var(--body)",
                          }}
                        />
                      )}
                      <button
                        onClick={next}
                        disabled={!form[cur.key] || busy}
                        style={{
                          width: 48, height: 48, borderRadius: 4, border: "none",
                          background: "var(--ink)", color: "white",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer", flexShrink: 0, alignSelf: "flex-end",
                          opacity: !form[cur.key] ? 0.4 : 1, fontSize: 20,
                        }}
                      >
                        {busy ? "…" : "→"}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 620px) {
          #contact .container-main > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
