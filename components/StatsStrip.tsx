export default function StatsStrip() {
  const stats = [
    { value: "23", label: "Years in Business" },
    { value: "5★", label: "Rated on Google" },
    { value: "7", label: "Days a Week" },
    { value: "9+", label: "Services Offered" },
  ];

  return (
    <section aria-label="Key stats" style={{ background: "oklch(0.65 0.14 52)" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              padding: "28px 32px",
              textAlign: "center",
              borderRight: i < stats.length - 1 ? "1px solid oklch(0.55 0.13 50 / 0.4)" : "none",
            }}
          >
            <div
              style={{
                fontFamily: "'Abril Fatface', serif",
                fontSize: "clamp(1.875rem, 3.5vw, 2.5rem)",
                color: "oklch(0.13 0.025 35)",
                lineHeight: 1,
                marginBottom: "4px",
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: "'Quattrocento Sans', sans-serif",
                fontSize: "0.8125rem",
                fontWeight: 700,
                color: "oklch(0.25 0.022 35)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
