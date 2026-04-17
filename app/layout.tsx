import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Curtice Home Repair | Merced's Best Handyman — 23 Years Experience",
  description: "Curtice Home Repair in Merced, CA. Full-service home repair: roofing, plumbing, electrical, flooring, drywall, fencing, painting & hot mopping. 23 years experience. 7 days a week. Call (209) 383-2653.",
  openGraph: {
    title: "Curtice Home Repair | Merced CA — 23 Years, U Name It",
    description: "23 years of old-school craftsmanship. Roofing, plumbing, electrical, flooring, drywall, fencing, painting & the specialty of hot mopping. Open 7 days. Call (209) 383-2653.",
    url: "https://curtice-home-repair.vercel.app",
    siteName: "Curtice Home Repair",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
