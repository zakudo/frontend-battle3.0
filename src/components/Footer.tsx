"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--noir, #172B36)",
        borderTop: "1px solid rgba(217,232,226,0.1)",
        padding: "48px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 32,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  background: "var(--accent, #FFC801)",
                  borderRadius: 7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image src="/svgs/cube-16-solid.svg" alt="" width={16} height={16} style={{ filter: "brightness(0)" }} />
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#F1F6F4",
                }}
              >
                NeuralFlow
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                color: "rgba(217,232,226,0.5)",
                maxWidth: 220,
                lineHeight: 1.6,
              }}
            >
              AI-powered data automation for the teams building tomorrow.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <div
              style={{
                display: "flex",
                gap: 48,
                flexWrap: "wrap",
              }}
            >
              {[
                { heading: "Product", links: ["Features", "Pricing", "Changelog"] },
                { heading: "Company", links: ["About", "Blog", "Careers"] },
                { heading: "Legal", links: ["Privacy", "Terms", "Security"] },
              ].map((col) => (
                <div key={col.heading}>
                  <h4
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600,
                      fontSize: 12,
                      color: "rgba(217,232,226,0.4)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 14,
                    }}
                  >
                    {col.heading}
                  </h4>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 14,
                            color: "rgba(217,232,226,0.55)",
                            textDecoration: "none",
                            transition: "color 150ms ease-out",
                          }}
                          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#FFC801")}
                          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(217,232,226,0.55)")}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            borderTop: "1px solid rgba(217,232,226,0.08)",
            paddingTop: 24,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              color: "rgba(217,232,226,0.35)",
            }}
          >
            © 2026 NeuralFlow. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <a
              href="#"
              aria-label="NeuralFlow on GitHub"
              style={{
                display: "flex",
                alignItems: "center",
                opacity: 0.4,
                transition: "opacity 150ms ease-out",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.4")}
            >
              <Image src="/svgs/link.svg" alt="" width={18} height={18} style={{ filter: "invert(1)" }} />
            </a>
            <a
              href="#"
              aria-label="NeuralFlow external link"
              style={{
                display: "flex",
                alignItems: "center",
                opacity: 0.4,
                transition: "opacity 150ms ease-out",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.4")}
            >
              <Image src="/svgs/arrow-trending-up.svg" alt="" width={18} height={18} style={{ filter: "invert(1)" }} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
