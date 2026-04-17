export default function AboutSection() {
  return (
    <section
      aria-label="About Curtice Home Repair"
      style={{
        background: "oklch(0.13 0.025 35)",
        padding: "100px 48px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "80px",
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
            About Robbie
          </span>
          <h2
            style={{
              fontFamily: "'Abril Fatface', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "oklch(0.97 0.012 75)",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            Old-School Craftsmanship.
            <br />
            Every Single Job.
          </h2>
          <p
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "oklch(0.60 0.018 35)",
              marginBottom: "20px",
              maxWidth: "520px",
            }}
          >
            Robbie Curtice founded Curtice Home Repair in 2003 with a
            commitment to doing things right the first time. Two decades
            later, that hasn&rsquo;t changed. Every job uses quality materials,
            proper technique, and the kind of craftsmanship that was standard
            before shortcuts became the norm.
          </p>
          <p
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "oklch(0.60 0.018 35)",
              maxWidth: "520px",
            }}
          >
            From a quick drywall patch to a hot mop job most contractors
            won&rsquo;t touch, Curtice Home Repair covers it all — open seven days
            a week so your repairs don&rsquo;t wait until Monday.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {[
            {
              label: "Founded",
              value: "2003 — 23 Years of Experience",
            },
            {
              label: "Specialty",
              value: "Hot Mopping (Shower Pans, Roofs, Fountains)",
            },
            {
              label: "Hours",
              value: "Mon–Fri 7am–5pm · Sat 7am–6pm · Sun 7am–5pm",
            },
            {
              label: "Coverage",
              value: "Merced, CA and surrounding area",
            },
            {
              label: "Rating",
              value: "5.0 Stars — 5 Google Reviews",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "16px",
                padding: "16px 0",
                borderBottom: "1px solid oklch(0.22 0.025 35)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Quattrocento Sans', sans-serif",
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                  color: "oklch(0.48 0.022 35)",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  paddingTop: "1px",
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontFamily: "'Quattrocento Sans', sans-serif",
                  fontSize: "0.9375rem",
                  color: "oklch(0.82 0.012 75)",
                  lineHeight: 1.5,
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
