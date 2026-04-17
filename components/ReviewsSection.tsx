const reviews = [
  {
    text: "Curtice Home Repair is the most professional, affordable, and trustworthy handyman I've ever hired. The team knows what they are doing, gets the job done, and they can fix anything.",
    author: "Satisfied Customer",
    platform: "Google · Merced",
  },
  {
    text: "Old school craftsmanship — they use quality materials and deliver quality work. This is how things used to be done, and it's a pleasure to find someone who still works this way.",
    author: "Community Member",
    platform: "Google · Merced",
  },
  {
    text: "Best handyman in town. Period.",
    author: "Local Reviewer",
    platform: "Google · Merced",
  },
];

export default function ReviewsSection() {
  return (
    <section
      aria-label="Customer reviews"
      style={{
        background: "oklch(0.97 0.012 75)",
        padding: "100px 48px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "56px" }}>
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
            What People Say
          </span>
          <h2
            style={{
              fontFamily: "'Abril Fatface', serif",
              fontSize: "clamp(1.875rem, 4vw, 2.875rem)",
              color: "oklch(0.12 0.020 240)",
              lineHeight: 1.1,
              maxWidth: "600px",
            }}
          >
            The Best Handyman in Town.
            <br />
            That&rsquo;s What They Said.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {reviews.map((r, i) => (
            <div
              key={i}
              style={{
                background: "oklch(0.93 0.012 75)",
                borderRadius: "4px",
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div style={{ color: "oklch(0.65 0.14 52)", fontSize: "1.125rem", letterSpacing: "2px" }} aria-label="Five stars">
                ★★★★★
              </div>
              <p
                style={{
                  fontFamily: "'Quattrocento Sans', sans-serif",
                  fontSize: "0.9375rem",
                  fontStyle: "italic",
                  lineHeight: 1.7,
                  color: "oklch(0.32 0.018 240)",
                  flex: 1,
                }}
              >
                &ldquo;{r.text}&rdquo;
              </p>
              <div>
                <div
                  style={{
                    fontFamily: "'Quattrocento Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    color: "oklch(0.14 0.020 240)",
                    marginBottom: "2px",
                  }}
                >
                  {r.author}
                </div>
                <div
                  style={{
                    fontFamily: "'Quattrocento Sans', sans-serif",
                    fontSize: "0.8125rem",
                    color: "oklch(0.52 0.018 240)",
                  }}
                >
                  {r.platform}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
