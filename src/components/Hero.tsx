"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Entry animation — total under 500ms as required
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    // Use rAF to ensure paint happens before animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = "opacity 400ms ease-out, transform 400ms ease-out";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 24px 80px",
        background:"radial-gradient(circle at top, rgba(60,255,124,.08), transparent 45%), #030303",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative circle */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "var(--accent)",
          opacity: 0.06,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "var(--accent)",
          color: "#ffffff",
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 500,
          fontSize: 12,
          padding: "6px 14px",
          borderRadius: 100,
          marginBottom: 32,
          letterSpacing: "0.05em",
        }}
      >
        <Image src="/svgs/arrow-trending-up.svg" alt="" width={14} height={14} />
        AI-POWERED · ENTERPRISE-READY
      </div>

      {/* Main headline */}
      <h1
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
          fontSize: "clamp(36px, 6vw, 72px)",
          lineHeight: 1.1,
          color: "#3cff7c",
          maxWidth: 800,
          marginBottom: 24,
          letterSpacing: "-0.02em",
        }}
      >
        Automate Your Data.<br />
        <span style={{ color: "var(--accent-2)" }}>10× Faster.</span>
      </h1>

      {/* Subheading */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "clamp(16px, 2vw, 20px)",
          fontWeight: 400,
          color: "#cfcfcf",
          maxWidth: 580,
          lineHeight: 1.7,
          marginBottom: 48,
        }}
      >
        NeuralFlow connects your entire data stack, automates complex pipelines,
        and surfaces insights — all powered by a next-gen AI engine built for teams that move fast.
      </p>

      {/* CTA buttons */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <a
          href="#pricing"
          style={{
            background:"rgba(60,255,124,.15)",
            color:"#3cff7c",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 16,
            padding: "14px 32px",
            borderRadius: 10,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            transition: "transform 150ms ease-out, box-shadow 150ms ease-out",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.transform = "translateY(-2px)";
            el.style.boxShadow = "0 8px 24px rgba(23,43,54,0.18)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "none";
          }}
        >
          Start Free Trial
          <Image src="/svgs/chevron-right.svg" alt="" width={18} height={18} style={{ filter: "invert(1) sepia(1) saturate(5) hue-rotate(10deg)" }} />
        </a>

        <a
          href="#features"
          style={{
            background:"transparent",
            color:"#000",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 16,
            padding: "14px 32px",
            borderRadius: 10,
            textDecoration: "none",
            border:"2px solid #3cff7c",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            transition: "background 150ms ease-out, color 150ms ease-out",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "var(--text-main)";
            el.style.color = "var(--bg)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "transparent";
            el.style.color = "var(--text-main)";
          }}
        >
          See Features
        </a>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          gap: 48,
          marginTop: 72,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { value: "50K+", label: "Workflows automated" },
          { value: "99.9%", label: "Uptime SLA" },
          { value: "10×", label: "Faster pipelines" },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: 32,
                color: "var(--text-main)",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                color:"#3cff7c",
                marginTop: 4,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
