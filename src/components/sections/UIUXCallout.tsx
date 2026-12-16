"use client";
import { motion } from "framer-motion";

export default function UIUXCallout() {
  return (
    <section style={{ background: "var(--paper-deep)", padding: "0 0 80px" }}>
      <div className="container-main">
        <motion.a
          href="https://vaibhav586.github.io/Vaibhav_ui_portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover="hover"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: 32,
            padding: "52px 56px",
            background: "#ec4d36",
            color: "white",
            textDecoration: "none",
            cursor: "pointer",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Ghost background word */}
          <div style={{
            position: "absolute", right: "-1%", top: "-15%",
            font: `700 clamp(90px,15vw,200px)/.85 var(--display)`,
            letterSpacing: "-.1em",
            color: "rgba(0,0,0,0.08)",
            pointerEvents: "none", userSelect: "none",
          }}>
            DESIGN
          </div>

          {/* Lime accent circle */}
          <div style={{
            position: "absolute", right: "18%", bottom: "-40%",
            width: 280, height: 280, borderRadius: "50%",
            background: "#d9f36b", opacity: 0.12,
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{
              font: `500 10px var(--mono)`, letterSpacing: ".16em",
              color: "rgba(255,255,255,.65)", margin: "0 0 16px",
            }}>
              ALSO A DESIGNER · UI/UX · VISUAL STORYTELLING
            </p>
            <h2 style={{
              font: `600 clamp(28px,4vw,54px)/.92 var(--display)`,
              letterSpacing: "-.06em", margin: "0 0 16px", color: "white",
            }}>
              See my{" "}
              <em style={{
                fontStyle: "normal",
                color: "#d9f36b",
              }}>design</em>{" "}
              work
            </h2>
            <p style={{
              font: `13px/1.75 var(--body)`,
              color: "rgba(255,255,255,.75)",
              maxWidth: 480, margin: 0,
            }}>
              Social media creatives, product UI, website design and visual identity — a separate portfolio of graphic & UI/UX work.
            </p>
          </div>

          {/* Arrow circle */}
          <motion.div
            variants={{ hover: { scale: 1.12, background: "#d9f36b", borderColor: "#d9f36b", color: "#191919" } }}
            transition={{ duration: 0.2 }}
            style={{
              position: "relative", zIndex: 1,
              width: 68, height: 68, borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 26, flexShrink: 0, color: "white",
            }}
          >
            ↗
          </motion.div>

          <style>{`
            @media (max-width: 620px) {
              .uiux-callout-inner { grid-template-columns: 1fr !important; padding: 36px 28px !important; }
            }
          `}</style>
        </motion.a>
      </div>
    </section>
  );
}
