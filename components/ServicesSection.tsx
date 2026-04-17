"use client";

const services = [
  { num: "01", title: "Roofing", desc: "Roof installation, repair, and replacement. Built to last in Merced's Central Valley climate." },
  { num: "02", title: "Plumbing", desc: "Residential plumbing repairs and installations — leaks, fixtures, pipes, water lines." },
  { num: "03", title: "Electrical", desc: "Electrical repairs and installation for residential properties. Reliable, safe, to code." },
  { num: "04", title: "Sheetrock & Drywall", desc: "Drywall installation and repair — patches, full rooms, smooth finish ready for paint." },
  { num: "05", title: "Flooring", desc: "Flooring installation and replacement for any room. Multiple material types handled." },
  { num: "06", title: "Fencing", desc: "Fence installation and repair for residential properties. Wood and standard fencing." },
  { num: "07", title: "Interior Painting", desc: "Interior painting done clean and right. Walls, trim, ceilings — full room or whole home." },
  { num: "08", title: "Hot Mopping", desc: "Specialty hot tar mopping for shower pans, flat roofs, and water fountains. A rare skill, done right." },
  { num: "09", title: "General Repairs", desc: "U NAME IT. If it needs fixing in your home, Robbie can handle it. One call, done right." },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      style={{
        background: "oklch(0.97 0.012 75)",
        padding: "100px 48px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "64px" }}>
          <span
            style={{
              fontFamily: "'Quattrocento Sans', sans-serif",
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "oklch(0.65 0.14 52)",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Services
          </span>
          <h2
            style={{
              fontFamily: "'Abril Fatface', serif",
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              color: "oklch(0.12 0.020 240)",
              lineHeight: 1.1,
            }}
          >
            Whatever Your Home Needs
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2px",
            background: "oklch(0.87 0.012 75)",
          }}
        >
          {services.map(s => (
            <ServiceCard key={s.num} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  const isSpecial = num === "08";
  return (
    <div
      style={{
        background: isSpecial ? "oklch(0.18 0.025 35)" : "oklch(0.97 0.012 75)",
        padding: "40px 36px",
        transition: "background 200ms ease-out",
        cursor: "default",
      }}
      onMouseEnter={e => (e.currentTarget.style.background = isSpecial ? "oklch(0.22 0.028 35)" : "oklch(0.93 0.012 75)")}
      onMouseLeave={e => (e.currentTarget.style.background = isSpecial ? "oklch(0.18 0.025 35)" : "oklch(0.97 0.012 75)")}
    >
      <div
        style={{
          fontFamily: "'Abril Fatface', serif",
          fontSize: "2.25rem",
          color: "oklch(0.65 0.14 52)",
          lineHeight: 1,
          marginBottom: "16px",
        }}
      >
        {num}
      </div>
      <h3
        style={{
          fontFamily: "'Abril Fatface', serif",
          fontSize: "1.1875rem",
          color: isSpecial ? "oklch(0.97 0.012 75)" : "oklch(0.12 0.020 240)",
          marginBottom: "10px",
          lineHeight: 1.2,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'Quattrocento Sans', sans-serif",
          fontSize: "0.9375rem",
          lineHeight: 1.65,
          color: isSpecial ? "oklch(0.62 0.018 35)" : "oklch(0.40 0.018 240)",
        }}
      >
        {desc}
      </p>
    </div>
  );
}
