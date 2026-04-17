export default function HotMoppingSection() {
  return (
    <section
      aria-label="Hot mopping specialty"
      style={{
        background: "oklch(0.18 0.025 35)",
        padding: "80px 48px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "60px",
          alignItems: "center",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "oklch(0.65 0.14 52)",
              display: "block",
              marginBottom: "16px",
            }}
          >
            Specialty Service
          </span>
          <h2
            style={{
              fontFamily: "'Abril Fatface', serif",
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              color: "oklch(0.97 0.012 75)",
              lineHeight: 1.1,
              marginBottom: "20px",
            }}
          >
            Hot Mopping —
            <br />
            <span style={{ color: "oklch(0.65 0.14 52)" }}>A Rare Craft</span>
          </h2>
          <p
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "oklch(0.62 0.018 35)",
              maxWidth: "500px",
            }}
          >
            Hot mopping is a time-tested waterproofing technique using hot tar
            applied in layers — most handymen don&rsquo;t offer it. Curtice Home
            Repair does it right: shower pans, flat roofs, and water fountains
            sealed to last.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            { title: "Shower Pans", desc: "Custom hot tar waterproofing for shower floors — the right way to prevent leaks and moisture damage for decades." },
            { title: "Flat Roofs", desc: "Built-up hot mop roofing system for flat or low-slope roofs — durable, weather-tight, and proven." },
            { title: "Water Fountains", desc: "Waterproof your outdoor or indoor water features with a proper hot mop application that seals completely." },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: "oklch(0.23 0.028 35)",
                borderRadius: "4px",
                padding: "24px 24px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Abril Fatface', serif",
                  fontSize: "1rem",
                  color: "oklch(0.65 0.14 52)",
                  marginBottom: "6px",
                }}
              >
                {item.title}
              </div>
              <p
                style={{
                  fontFamily: "'Quattrocento Sans', sans-serif",
                  fontSize: "0.875rem",
                  lineHeight: 1.6,
                  color: "oklch(0.55 0.018 35)",
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
