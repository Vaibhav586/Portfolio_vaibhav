"use client";
import { useState, useEffect } from "react";
import { data } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const links = ["About", "Experience", "Projects", "Research", "Skills", "Contact"];

  // Sync state with whatever the blocking script already applied
  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setDark(!dark);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "var(--nav-bg)",
      borderBottom: "1px solid var(--nav-border)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      transition: "background 0.35s ease",
    }}>
      <nav className="container-main" style={{
        minHeight: 76, display: "flex", alignItems: "center",
        justifyContent: "space-between", gap: 24,
      }}>

        {/* Wordmark */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0, font: `700 20px var(--display)`, letterSpacing: "-.08em", color: "var(--ink)", flexShrink: 0 }}
        >
          VAIBHAV<span style={{ color: "var(--red)", font: `500 10px var(--mono)`, verticalAlign: "top", marginLeft: 3 }}>✳</span>
        </button>

        {/* Desktop links */}
        <div className="desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontWeight: 600, fontSize: 13, fontFamily: "var(--body)", transition: "color .2s", padding: 0 }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--red)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
            >{l}</button>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          {/* Theme toggle */}
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme" title={dark ? "Switch to light" : "Switch to dark"}>
            {dark ? "☀" : "◐"}
          </button>

          {/* Resume — desktop only */}
          <a href={data.resume} download className="desktop-nav"
            style={{
              padding: "10px 18px", border: "1px solid var(--ink)", borderRadius: 999,
              fontSize: 12, fontWeight: 700, color: "var(--ink)",
              transition: "background .2s, color .2s, border-color .2s",
              display: "inline-flex", alignItems: "center", gap: 6,
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "var(--red)"; el.style.color = "white"; el.style.borderColor = "var(--red)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "transparent"; el.style.color = "var(--ink)"; el.style.borderColor = "var(--ink)"; }}
          >
            Resume <span style={{ color: "var(--red)" }}>↗</span>
          </a>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(o => !o)} aria-label="Toggle menu" className="mobile-toggle"
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 8, flexDirection: "column", gap: 5 }}
          >
            <span style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 1, transition: "transform .2s", transform: open ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <span style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 1, transition: "opacity .2s", opacity: open ? 0 : 1 }} />
            <span style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 1, transition: "transform .2s", transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{ borderTop: "1px solid var(--line)", background: "var(--paper)", padding: "10px 18px 20px", display: "flex", flexDirection: "column" }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: "13px 4px", fontSize: 13, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--body)", borderBottom: "1px solid var(--line)" }}
            >{l}</button>
          ))}
          <a href={data.resume} download
            style={{ marginTop: 16, textAlign: "center", padding: "12px", border: "1px solid var(--ink)", borderRadius: 999, fontSize: 12, fontWeight: 700, color: "var(--ink)" }}
          >Resume ↗</a>
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
