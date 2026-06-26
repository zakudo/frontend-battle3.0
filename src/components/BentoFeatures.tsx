"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

const FEATURES = [
  {
    id: 0,
    title: "AI Pipeline Builder",
    desc: "Drag-and-drop your entire data workflow. NeuralFlow's AI suggests optimal connections and auto-heals broken pipelines before you even notice.",
    icon: "/svgs/arrow-path.svg",
    accent: "#FFC801",
    size: "large", // spans 2 cols
  },
  {
    id: 1,
    title: "Real-time Analytics",
    desc: "Live dashboards that update as your data flows. Spot anomalies and trends in milliseconds.",
    icon: "/svgs/chart-pie.svg",
    accent: "#114C5A",
    size: "small",
  },
  {
    id: 2,
    title: "Smart Integrations",
    desc: "One-click connect to 300+ tools. REST, GraphQL, webhooks — all handled automatically.",
    icon: "/svgs/link.svg",
    accent: "#FF9932",
    size: "small",
  },
  {
    id: 3,
    title: "Automation Engine",
    desc: "Define rules once. NeuralFlow executes millions of decisions per second with zero downtime.",
    icon: "/svgs/cog-8-tooth.svg",
    accent: "#172B36",
    size: "small",
  },
  {
    id: 4,
    title: "Growth Intelligence",
    desc: "Predictive analytics surface revenue opportunities your team would miss manually.",
    icon: "/svgs/arrow-trending-up.svg",
    accent: "#114C5A",
    size: "small",
  },
];

export default function BentoFeatures() {
  // activeIndex tracks which bento card is hovered/focused — 
  // this gets transferred to accordion on resize (the "Context Lock" requirement)
  const activeIndexRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Accordion open state (for mobile)
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  // Track if we're on mobile
  const [isMobile, setIsMobile] = useState(false);

  // ── Context Lock: transfer active bento index to accordion on resize ──────
  const handleResize = useCallback(() => {
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);

    // THE KEY REQUIREMENT: if resizing from desktop→mobile while a card is active,
    // open that same card in the accordion
    if (mobile && activeIndexRef.current !== null) {
      setOpenAccordion(activeIndexRef.current);
    }
  }, []);

  useEffect(() => {
    // Set initial state
    handleResize();

    const observer = new ResizeObserver(handleResize);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [handleResize]);

  const handleBentoHover = (id: number | null) => {
    activeIndexRef.current = id;
    setActiveIndex(id);
  };

  // ── MOBILE: Accordion layout ─────────────────────────────────────────────
  if (isMobile) {
    return (
      <section id="features" style={{ padding: "80px 20px", background: "#050505" }}>
        <h2
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: 28,
            color: "var(--text-main)",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          Everything you need
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 16,
            color: "var(--text-muted)",
            textAlign: "center",
            marginBottom: 32,
          }}
        >
          A complete AI automation suite, built for speed.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {FEATURES.map((feature, idx) => {
            const isOpen = openAccordion === feature.id;
            return (
              <article
                key={feature.id}
                style={{
                  borderRadius: idx === 0 ? "12px 12px 0 0" : idx === FEATURES.length - 1 ? "0 0 12px 12px" : 0,
                  border: "1px solid var(--border)",
                  borderTop: idx === 0 ? "1px solid var(--border)" : "none",
                  background: "var(--bg-card)",
                  overflow: "hidden",
                }}
              >
                {/* Accordion header — touch optimized, large tap target */}
                <button
                  onClick={() => setOpenAccordion(isOpen ? null : feature.id)}
                  aria-expanded={isOpen}
                  aria-controls={`accordion-panel-${feature.id}`}
                  style={{
                    width: "100%",
                    padding: "18px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    gap: 12,
                    transition: "background 150ms ease-out",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--mint)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "none")}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: feature.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src={feature.icon}
                        alt=""
                        width={18}
                        height={18}
                        style={{
                          filter: feature.accent === "#FFC801" || feature.accent === "#FF9932"
                            ? "brightness(0)"
                            : "brightness(0) invert(1)",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                        fontSize: 15,
                        color: "var(--text-main)",
                        textAlign: "left",
                      }}
                    >
                      {feature.title}
                    </span>
                  </div>

                  {/* Chevron — rotates on open */}
                  <Image
                    src="/svgs/chevron-up.svg"
                    alt=""
                    width={20}
                    height={20}
                    style={{
                      flexShrink: 0,
                      transition: "transform 300ms ease-in-out",
                      transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
                    }}
                  />
                </button>

                {/* Accordion panel — CSS max-height transition (no JS animation lib!) */}
                <div
                  id={`accordion-panel-${feature.id}`}
                  role="region"
                  style={{
                    maxHeight: isOpen ? "200px" : "0",
                    overflow: "hidden",
                    transition: "max-height 350ms ease-in-out",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: "var(--text-muted)",
                      padding: "0 20px 20px 70px",
                    }}
                  >
                    {feature.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  // ── DESKTOP: Bento Grid layout ────────────────────────────────────────────
  return (
    <section id="features" style={{ padding: "100px 24px", background: "#050505" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(28px, 4vw, 44px)",
            color: "var(--text-main)",
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          Everything you need
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            color: "var(--text-muted)",
            textAlign: "center",
            marginBottom: 56,
          }}
        >
          A complete AI automation suite, built for speed.
        </p>

        {/* Bento grid: 3 columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "auto auto",
            gap: 20,
          }}
        >
          {/* Large card (col span 2) */}
          <article
            onMouseEnter={() => handleBentoHover(FEATURES[0].id)}
            onMouseLeave={() => handleBentoHover(null)}
            style={{
              gridColumn: "span 2",
              borderRadius: 16,
              background: activeIndex === FEATURES[0].id ? "var(--text-main)" : "var(--bg-card)",
              border: "1px solid var(--border)",
              padding: 36,
              cursor: "pointer",
              transition: "background 300ms ease-in-out, transform 300ms ease-in-out, box-shadow 300ms ease-in-out",
              transform: activeIndex === FEATURES[0].id ? "translateY(-4px)" : "translateY(0)",
              boxShadow: activeIndex === FEATURES[0].id ? "0 16px 48px rgba(23,43,54,0.15)" : "none",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: FEATURES[0].accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Image src={FEATURES[0].icon} alt="" width={24} height={24} style={{ filter: "brightness(0)" }} />
            </div>
            <h3
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: 22,
                color: activeIndex === FEATURES[0].id ? "#FFC801" : "var(--text-main)",
                marginBottom: 12,
                transition: "color 300ms ease-in-out",
              }}
            >
              {FEATURES[0].title}
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                lineHeight: 1.7,
                color: activeIndex === FEATURES[0].id ? "#D9E8E2" : "var(--text-muted)",
                maxWidth: 480,
                transition: "color 300ms ease-in-out",
              }}
            >
              {FEATURES[0].desc}
            </p>
          </article>

          {/* Small cards */}
          {FEATURES.slice(1).map((feature) => (
            <article
              key={feature.id}
              onMouseEnter={() => handleBentoHover(feature.id)}
              onMouseLeave={() => handleBentoHover(null)}
              style={{
                borderRadius: 16,
                background: activeIndex === feature.id ? feature.accent : "var(--bg-card)",
                border: "1px solid var(--border)",
                padding: 28,
                cursor: "pointer",
                transition: "background 300ms ease-in-out, transform 300ms ease-in-out, box-shadow 300ms ease-in-out",
                transform: activeIndex === feature.id ? "translateY(-4px)" : "translateY(0)",
                boxShadow: activeIndex === feature.id ? "0 12px 32px rgba(23,43,54,0.12)" : "none",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: activeIndex === feature.id ? "rgba(255,255,255,0.2)" : "var(--mint)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                  transition: "background 300ms ease-in-out",
                }}
              >
                <Image
                  src={feature.icon}
                  alt=""
                  width={20}
                  height={20}
                  style={{
                    filter: activeIndex === feature.id ? "brightness(0) invert(1)" : "brightness(0)",
                    transition: "filter 300ms ease-in-out",
                  }}
                />
              </div>
              <h3
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 600,
                  fontSize: 16,
                  color: activeIndex === feature.id
                    ? (feature.accent === "#172B36" || feature.accent === "#114C5A" ? "#FFC801" : "#172B36")
                    : "var(--text-main)",
                  marginBottom: 8,
                  transition: "color 300ms ease-in-out",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: activeIndex === feature.id
                    ? (feature.accent === "#172B36" || feature.accent === "#114C5A" ? "#D9E8E2" : "#114C5A")
                    : "var(--text-muted)",
                  transition: "color 300ms ease-in-out",
                }}
              >
                {feature.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
