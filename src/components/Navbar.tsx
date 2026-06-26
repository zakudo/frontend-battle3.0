"use client";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(241,246,244,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "var(--accent)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image src="/svgs/cube-16-solid.svg" alt="" width={18} height={18} style={{ filter: "invert(1) brightness(0)" }} />
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 18, color: "var(--text-main)" }}>
            NeuralFlow
          </span>
        </a>

        {/* Desktop nav links */}
        <ul
          style={{
            display: "flex",
            gap: 32,
            listStyle: "none",
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {["Features", "Pricing", "About"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: 15,
                  color: "var(--text-muted)",
                  textDecoration: "none",
                  transition: "color 150ms ease-out",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text-main)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: search + CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            aria-label="Search"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              borderRadius: 8,
              transition: "background 150ms ease-out",
              display: "flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--border)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "none")}
          >
            <Image src="/svgs/search.svg" alt="Search" width={20} height={20} />
          </button>

          <a
            href="#pricing"
            style={{
              background: "var(--accent)",
              color: "var(--text-main)",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              padding: "8px 20px",
              borderRadius: 8,
              textDecoration: "none",
              transition: "background 150ms ease-out, transform 150ms ease-out",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--accent-2)";
              el.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--accent)";
              el.style.transform = "translateY(0)";
            }}
          >
            Get Started
            <Image src="/svgs/link-solid.svg" alt="" width={14} height={14} />
          </a>

          {/* Mobile hamburger */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              display: "none",
            }}
            className="show-mobile"
          >
            <Image
              src={menuOpen ? "/svgs/x-mark.svg" : "/svgs/chevron-down.svg"}
              alt=""
              width={22}
              height={22}
            />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            background: "var(--bg)",
            borderTop: "1px solid var(--border)",
            padding: "16px 24px",
          }}
        >
          {["Features", "Pricing", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: 16,
                color: "var(--text-main)",
                textDecoration: "none",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
