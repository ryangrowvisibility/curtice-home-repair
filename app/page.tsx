import HeroSection from "@/components/HeroSection";
import StatsStrip from "@/components/StatsStrip";
import ServicesSection from "@/components/ServicesSection";
import HotMoppingSection from "@/components/HotMoppingSection";
import ReviewsSection from "@/components/ReviewsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Curtice Home Repair",
            description:
              "Full-service home repair in Merced, CA. Roofing, plumbing, electrical, flooring, drywall, fencing, painting, and the specialty service of hot mopping.",
            telephone: "(209) 383-2653",
            address: {
              "@type": "PostalAddress",
              streetAddress: "818 W 12th St",
              addressLocality: "Merced",
              addressRegion: "CA",
              postalCode: "95341",
              addressCountry: "US",
            },
            areaServed: { "@type": "City", name: "Merced, CA" },
            foundingDate: "2003",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "5",
            },
            openingHours: [
              "Mo-Fr 07:00-17:00",
              "Sa 07:00-18:00",
              "Su 07:00-17:00",
            ],
            founder: { "@type": "Person", name: "Robbie Curtice" },
          }),
        }}
      />
      <HeroSection />
      <StatsStrip />
      <ServicesSection />
      <HotMoppingSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
