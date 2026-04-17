"use client";

export default function HeroSection() {
  return (
    <section
      aria-label="Hero"
      style={{
        background: "oklch(0.13 0.025 35)",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Large decorative "23" */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-0.04em",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(260px, 38vw, 510px)",
          fontFamily: "'Abril Fatface', serif",
          lineHeight: 1,
          color: "oklch(0.20 0.028 35)",
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.03em",
        }}
      >
        23
      </div>

      {/* Nav */}
      <nav
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          padding: "24px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "'Abril Fatface', serif",
            fontSize: "1.125rem",
            color: "oklch(0.97 0.012 75)",
            letterSpacing: "0.01em",
          }}
        >
          Curtice Home Repair
        </span>
        <a
          href="tel:2093832653"
          style={{
            background: "oklch(0.65 0.14 52)",
            color: "oklch(0.12 0.020 240)",
            fontFamily: "'Quattrocento Sans', sans-serif",
            fontWeight: 700,
            fontSize: "0.875rem",
            padding: "10px 22px",
            borderRadius: "4px",
            textDecoration: "none",
            letterSpacing: "0.02em",
            transition: "background 180ms ease-out, transform 160ms ease-out",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "oklch(0.75 0.14 55)")}
          onMouseLeave={e => (e.currentTarget.style.background = "oklch(0.65 0.14 52)")}
          onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
        >
          (209) 383-2653
        </a>
      </nav>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 48px 80px",
          width: "100%",
        }}
      >
        {/* Years badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "oklch(0.65 0.14 52 / 0.15)",
            border: "1px solid oklch(0.65 0.14 52 / 0.35)",
            borderRadius: "4px",
            padding: "6px 16px",
            marginBottom: "32px",
          }}
        >
          <span
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "0.8125rem",
              fontWeight: 700,
              color: "oklch(0.65 0.14 52)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Est. 2003 · 23 Years in Merced
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Abril Fatface', serif",
            fontSize: "clamp(2.75rem, 7vw, 5.5rem)",
            lineHeight: 1.0,
            color: "oklch(0.97 0.012 75)",
            maxWidth: "700px",
            marginBottom: "24px",
            letterSpacing: "0.01em",
          }}
        >
          23 Years.
          <br />
          <span style={{ color: "oklch(0.65 0.14 52)" }}>U Name It,</span>
          <br />
          We Fix It.
        </h1>

        <p
          style={{
            fontFamily: "'Quattrocento Sans', sans-serif",
            fontSize: "clamp(1rem, 1.8vw, 1.125rem)",
            lineHeight: 1.75,
            color: "oklch(0.65 0.022 35)",
            maxWidth: "500px",
            marginBottom: "48px",
          }}
        >
          Roofing, plumbing, electrical, drywall, flooring, fencing, painting —
          and the rare specialty of <strong style={{ color: "oklch(0.80 0.012 75)" }}>hot mopping</strong>.
          Old-school craftsmanship, quality materials, every job. Open 7 days a week.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a
            href="tel:2093832653"
            style={{
              background: "oklch(0.65 0.14 52)",
              color: "oklch(0.12 0.020 240)",
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontWeight: 700,
              fontSize: "1rem",
              padding: "16px 36px",
              borderRadius: "4px",
              textDecoration: "none",
              letterSpacing: "0.02em",
              transition: "background 180ms ease-out, transform 160ms ease-out",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "oklch(0.75 0.14 55)")}
            onMouseLeave={e => (e.currentTarget.style.background = "oklch(0.65 0.14 52)")}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            Call for a Free Estimate
          </a>
          <a
            href="#services"
            style={{
              border: "1.5px solid oklch(0.38 0.025 35)",
              color: "oklch(0.78 0.012 75)",
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontWeight: 700,
              fontSize: "1rem",
              padding: "16px 36px",
              borderRadius: "4px",
              textDecoration: "none",
              letterSpacing: "0.02em",
              transition: "border-color 180ms ease-out, color 180ms ease-out",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "oklch(0.65 0.14 52)";
              e.currentTarget.style.color = "oklch(0.97 0.012 75)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "oklch(0.38 0.025 35)";
              e.currentTarget.style.color = "oklch(0.78 0.012 75)";
            }}
          >
            View All Services
          </a>
        </div>

        {/* Hours badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "44px" }}>
          <span
            style={{
              display: "inline-block",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "oklch(0.65 0.14 52)",
              boxShadow: "0 0 0 3px oklch(0.65 0.14 52 / 0.3)",
            }}
          />
          <span
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "0.875rem",
              color: "oklch(0.48 0.022 35)",
            }}
          >
            Mon–Fri 7am–5pm · Sat 7am–6pm · Sun 7am–5pm · Merced, CA
          </span>
        </div>
      </div>
    </section>
  );
}
