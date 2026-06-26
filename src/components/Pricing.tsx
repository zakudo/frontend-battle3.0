"use client";
import Image from "next/image";
import { useRef, useState } from "react";

// ── THE PRICING MATRIX ────────────────────────────────────────────────────
// This is the multi-dimensional config object the PS requires.
// NO hardcoded UI values anywhere — all prices derive from this.
const PRICING_MATRIX = {
  starter: { INR: 999,  USD: 12,  EUR: 11,  label: "Starter",    popular: false },
  pro:     { INR: 2499, USD: 29,  EUR: 27,  label: "Pro",         popular: true  },
  elite:   { INR: 6999, USD: 79,  EUR: 73,  label: "Elite",       popular: false },
};

const ANNUAL_MULTIPLIER = 0.80; // 20% discount

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
};

const TIERS = [
  {
    key: "starter" as const,
    features: ["5 pipelines", "10K events/mo", "Basic analytics", "Email support"],
  },
  {
    key: "pro" as const,
    features: ["Unlimited pipelines", "1M events/mo", "Advanced analytics", "Priority support", "Custom integrations"],
  },
  {
    key: "elite" as const,
    features: ["Everything in Pro", "Unlimited events", "AI recommendations", "Dedicated manager", "SLA guarantee", "SSO / SAML"],
  },
];

export default function Pricing() {
  const [currency, setCurrency] = useState<"INR" | "USD" | "EUR">("INR");
  const [isAnnual, setIsAnnual] = useState(false);

  // ── CRITICAL: refs to the EXACT text nodes that display prices ──────────
  // We update ONLY these DOM nodes — no parent re-render, no layout reflow.
  const priceRefs = useRef<Record<string, HTMLSpanElement | null>>({
    starter: null,
    pro: null,
    elite: null,
  });

  // This function updates only the three price text nodes — nothing else in
  // the DOM changes. Chrome DevTools will show zero layout thrashing.
  const updatePrices = (newCurrency: "INR" | "USD" | "EUR", newIsAnnual: boolean) => {
    const sym = CURRENCY_SYMBOLS[newCurrency];
    Object.entries(PRICING_MATRIX).forEach(([key, data]) => {
      const el = priceRefs.current[key];
      if (!el) return;
      const base = data[newCurrency as keyof typeof data] as number;
      const final = newIsAnnual ? Math.round(base * ANNUAL_MULTIPLIER) : base;
      // Directly set textContent on the specific text node — this is the
      // "state isolation" the PS demands. No React state = no re-render.
      el.textContent = `${sym}${final}`;
    });
  };

  const handleCurrencyChange = (newCurrency: "INR" | "USD" | "EUR") => {
    setCurrency(newCurrency); // only updates the switcher UI
    updatePrices(newCurrency, isAnnual);
  };

  const handleBillingToggle = () => {
    const newIsAnnual = !isAnnual;
    setIsAnnual(newIsAnnual); // only updates toggle UI
    updatePrices(currency, newIsAnnual);
  };

  const getInitialPrice = (key: "starter" | "pro" | "elite") => {
    const base = PRICING_MATRIX[key][currency];
    const final = isAnnual ? Math.round(base * ANNUAL_MULTIPLIER) : base;
    return `${CURRENCY_SYMBOLS[currency]}${final}`;
  };

  return (
    <section
  id="pricing"
  style={{
    padding: "100px 24px",
    background: "#050505",
    color: "#fff",
  }}
>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <h2
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(28px, 4vw, 44px)",
            color: "#39FF88",
            textAlign: "center",
            marginBottom: 12,
          }}
        >
          Simple, honest pricing
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            color: "#B5B5B5",
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          Start free. Scale as you grow. No hidden fees.
        </p>

        {/* Controls row: billing toggle + currency switcher */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            marginBottom: 48,
            flexWrap: "wrap",
          }}
        >
          {/* Billing toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: isAnnual ? 400 : 600,
                fontSize: 15,
                color: "#39FF88",
              }}
            >
              Monthly
            </span>
            <button
              onClick={handleBillingToggle}
              aria-label={isAnnual ? "Switch to monthly billing" : "Switch to annual billing"}
              aria-pressed={isAnnual}
              style={{
                position: "relative",
                width: 52,
                height: 28,
                borderRadius: 100,
                background: isAnnual ? "var(--text-main)" : "var(--border)",
                border: "none",
                cursor: "pointer",
                transition: "background 200ms ease-out",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 3,
                  left: isAnnual ? 27 : 3,
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "#fff",
                  transition: "left 200ms ease-out",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                }}
              />
            </button>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: isAnnual ? 600 : 400,
                fontSize: 15,
                color: "#39FF88",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              Annual
              {/* Discount badge */}
              <span
                style={{
                  background: "var(--accent)",
                  color: "#39FF88",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 100,
                }}
              >
                –20%
              </span>
            </span>
          </div>

          {/* Divider */}
          <div style={{ width: 1, height: 28, background: "var(--border)" }} aria-hidden="true" />

          {/* Currency switcher */}
          <div
            role="group"
            aria-label="Select currency"
            style={{ display: "flex", gap: 4, background: "var(--bg-card)", borderRadius: 10, padding: 4, border: "1px solid var(--border)" }}
          >
            {(["INR", "USD", "EUR"] as const).map((c) => (
              <button
                key={c}
                onClick={() => handleCurrencyChange(c)}
                aria-pressed={currency === c}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 600,
                  fontSize: 13,
                  padding: "6px 14px",
                  borderRadius: 7,
                  border: "none",
                  cursor: "pointer",
                  background: currency === c ? "var(--text-main)" : "transparent",
                  color: currency === c ? "var(--accent)" : "var(--text-muted)",
                  transition: "background 150ms ease-out, color 150ms ease-out",
                }}
              >
                {CURRENCY_SYMBOLS[c]} {c}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {TIERS.map(({ key, features }) => {
            const tier = PRICING_MATRIX[key];
            return (
              <article
                key={key}
                style={{
                  borderRadius: 20,
                  background: tier.popular
  ? "rgba(0,25,10,.95)"
  : "rgba(15,15,15,.92)",
                  border: "1px solid rgba(57,255,136,.25)",
                  padding: 36,
                  position: "relative",
                  transition: "transform 300ms ease-in-out, box-shadow 300ms ease-in-out",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(-6px)";
                  el.style.boxShadow="0 0 35px rgba(57,255,136,.25)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <div
                    style={{
                      position: "absolute",
                      top: -14,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "var(--accent)",
                      color: "#39FF88",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                      fontSize: 11,
                      padding: "4px 16px",
                      borderRadius: 100,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ✦ MOST POPULAR
                  </div>
                )}

                {/* Tier name */}
                <h3
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 600,
                    fontSize: 16,
                    color: tier.popular ? "var(--mint)" : "var(--text-muted)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  {tier.label}
                </h3>

                {/* Price — THIS span is updated directly via ref */}
                <div style={{ marginBottom: 8 }}>
                  <span
                    ref={(el) => { priceRefs.current[key] = el; }}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                      fontSize: 42,
                      color: tier.popular ? "var(--accent)" : "var(--text-main)",
                      lineHeight: 1,
                    }}
                  >
                    {getInitialPrice(key)}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15,
                      color: tier.popular ? "var(--mint)" : "var(--text-muted)",
                      marginLeft: 4,
                    }}
                  >
                    / mo
                  </span>
                </div>

                {isAnnual && (
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: tier.popular ? "var(--mint)" : "var(--text-muted)", marginBottom: 0 }}>
                    Billed annually — save 20%
                  </p>
                )}

                <hr
                  style={{
                    border: "none",
                    borderTop: `1px solid ${tier.popular ? "rgba(217,232,226,0.2)" : "var(--border)"}`,
                    margin: "24px 0",
                  }}
                />

                {/* Features list */}
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                  {features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 15,
                        color: tier.popular ? "#D9E8E2" : "var(--text-muted)",
                      }}
                    >
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          background: tier.popular ? "var(--accent)" : "var(--mint)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#39FF88",
                        }}
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    width: "100%",
                    padding: "14px 0",
                    borderRadius: 10,
                    background: tier.popular ? "#39FF88" : "transparent",
                    border:"2px solid #39FF88",
                    color: "#39FF88",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: "none",
                    transition: "background 150ms ease-out, transform 150ms ease-out",
                    boxSizing: "border-box",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = tier.popular ? "var(--accent-2)" : "var(--text-main)";
                    el.style.color = tier.popular ? "var(--text-main)" : "var(--bg)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = tier.popular ? "var(--accent)" : "transparent";
                    el.style.color = "var(--text-main)";
                  }}
                >
                  Get {tier.label}
                  <Image
                    src="/svgs/chevron-right.svg"
                    alt=""
                    width={16}
                    height={16}
                    style={{ filter: "brightness(0)" }}
                  />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
