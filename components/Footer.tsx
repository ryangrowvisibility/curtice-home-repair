export default function Footer() {
  return (
    <footer style={{ background: "oklch(0.10 0.018 35)", padding: "36px 48px" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Abril Fatface', serif",
              fontSize: "1rem",
              color: "oklch(0.97 0.012 75)",
              marginBottom: "4px",
            }}
          >
            Curtice Home Repair
          </div>
          <div
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "0.8125rem",
              color: "oklch(0.40 0.018 35)",
            }}
          >
            (209) 383-2653 · 818 W 12th St, Merced, CA · Est. 2003
          </div>
        </div>
        <div
          style={{
            fontFamily: "'Quattrocento Sans', sans-serif",
            fontSize: "0.75rem",
            color: "oklch(0.32 0.015 35)",
          }}
        >
          © {new Date().getFullYear()} Curtice Home Repair
        </div>
      </div>
    </footer>
  );
}
