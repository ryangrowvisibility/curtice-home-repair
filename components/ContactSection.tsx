"use client";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="Contact Curtice"
      style={{
        background: "oklch(0.65 0.14 52)",
        padding: "80px 48px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <h2
          style={{
            fontFamily: "'Abril Fatface', serif",
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            color: "oklch(0.12 0.020 240)",
            lineHeight: 1.05,
            marginBottom: "16px",
          }}
        >
          Ready to Get It Fixed?
        </h2>
        <p
          style={{
            fontFamily: "'Quattrocento Sans', sans-serif",
            fontSize: "1.0625rem",
            lineHeight: 1.7,
            color: "oklch(0.25 0.022 35)",
            marginBottom: "44px",
            maxWidth: "460px",
            margin: "0 auto 44px",
          }}
        >
          Call Robbie directly for a free estimate. Seven days a week, no
          runaround, no waiting until Monday.
        </p>

        <a
          href="tel:2093832653"
          style={{
            background: "oklch(0.12 0.020 240)",
            color: "oklch(0.97 0.012 75)",
            fontFamily: "'Quattrocento Sans', sans-serif",
            fontWeight: 700,
            fontSize: "1.125rem",
            padding: "20px 48px",
            borderRadius: "4px",
            textDecoration: "none",
            letterSpacing: "0.02em",
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            transition: "background 180ms ease-out, transform 160ms ease-out",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "oklch(0.20 0.025 240)")}
          onMouseLeave={e => (e.currentTarget.style.background = "oklch(0.12 0.020 240)")}
          onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 5.88 5.88l1.95-1.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          (209) 383-2653
        </a>

        <p
          style={{
            fontFamily: "'Quattrocento Sans', sans-serif",
            fontSize: "0.875rem",
            color: "oklch(0.30 0.022 35)",
            marginTop: "28px",
          }}
        >
          818 W 12th St, Merced, CA 95341 · Open 7 Days a Week
        </p>
      </div>
    </section>
  );
}
