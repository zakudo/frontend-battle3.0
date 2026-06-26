"use client";
import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Head of Data, Razorpay",
    quote: "NeuralFlow cut our pipeline build time from weeks to hours. The AI suggestions are eerily accurate.",
    avatar: "PS",
  },
  {
    name: "Marcus Chen",
    role: "CTO, Growthstack",
    quote: "We replaced 3 tools with NeuralFlow. The performance isolation on the pricing engine alone is worth it.",
    avatar: "MC",
  },
  {
    name: "Leila Ahmadi",
    role: "Engineering Lead, Finova",
    quote: "The bento-to-accordion UI on mobile is the slickest I've seen. Ships fast, breaks nothing.",
    avatar: "LA",
  },
];

const LOGOS = ["Razorpay", "Growthstack", "Finova", "Veritas", "Stackr", "Pulsedata"];

export default function SocialProof() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 24px",
        background: "var(--text-main)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Heading */}
        <h2
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(26px, 4vw, 40px)",
            color: "var(--accent)",
            textAlign: "center",
            marginBottom: 12,
          }}
        >
          Loved by data teams worldwide
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 17,
            color: "var(--mint)",
            textAlign: "center",
            marginBottom: 60,
          }}
        >
          Join 50,000+ engineers who ship faster with NeuralFlow.
        </p>

        {/* Logo strip */}
        <div
          aria-label="Our customers"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            justifyContent: "center",
            marginBottom: 64,
          }}
        >
          {LOGOS.map((logo) => (
            <div
              key={logo}
              style={{
                padding: "10px 24px",
                borderRadius: 8,
                border: "1px solid rgba(217,232,226,0.15)",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 600,
                fontSize: 14,
                color: "rgba(217,232,226,0.55)",
                letterSpacing: "0.06em",
                transition: "color 150ms ease-out, border-color 150ms ease-out",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "#FFC801";
                el.style.borderColor = "rgba(255,200,1,0.4)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "rgba(217,232,226,0.55)";
                el.style.borderColor = "rgba(217,232,226,0.15)";
              }}
            >
              {logo}
            </div>
          ))}
        </div>

        {/* Testimonial cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              style={{
                background: "rgba(217,232,226,0.06)",
                border: "1px solid rgba(217,232,226,0.12)",
                borderRadius: 16,
                padding: 28,
                transition: "border-color 200ms ease-out, background 200ms ease-out",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,200,1,0.3)";
                el.style.background = "rgba(255,200,1,0.05)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(217,232,226,0.12)";
                el.style.background = "rgba(217,232,226,0.06)";
              }}
            >
              {/* Quote icon */}
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 48,
                  color: "var(--accent)",
                  lineHeight: 1,
                  marginBottom: 12,
                  opacity: 0.6,
                }}
              >
                "
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "var(--mint)",
                  marginBottom: 24,
                  fontStyle: "italic",
                }}
              >
                {t.quote}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {/* Avatar */}
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "var(--text-main)",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: 15,
                      color: "#F1F6F4",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13,
                      color: "rgba(217,232,226,0.6)",
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
