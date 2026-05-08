import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import { GYM } from "@/lib/constants";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = GYM.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Awasthi Fitness Club | Best Gym in Jabalpur | CrossFit, Powerlifting & Weight Training",
    template: "%s | Awasthi Fitness Club — Jabalpur",
  },
  description:
    "Join Awasthi Fitness Club — Jabalpur's top-rated unisex gym since 2002. CrossFit, powerlifting & weight training with expert trainers. 4.6★ Google rating. Book your free trial today! Shastri Nagar, Jabalpur MP.",
  keywords: [
    "gym in Jabalpur",
    "best gym in Jabalpur",
    "CrossFit gym Jabalpur",
    "powerlifting gym Jabalpur",
    "unisex gym Jabalpur",
    "weight training Jabalpur",
    "gym near me Jabalpur",
    "Shastri Nagar gym",
    "Awasthi Fitness Club",
    "fitness center Jabalpur",
    "personal trainer Jabalpur",
    "gym membership Jabalpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: GYM.name,
    title: "Awasthi Fitness Club | Best Gym in Jabalpur Since 2002",
    description:
      "Jabalpur's premier unisex gym. CrossFit, Powerlifting & Weight Training since 2002. 4.6★ rated. Free trial session available.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Awasthi Fitness Club — Jabalpur's Best Gym" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Awasthi Fitness Club | Best Gym in Jabalpur",
    description: "CrossFit, Powerlifting & Weight Training since 2002. Free trial available.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: siteUrl },
};

const schemaJsonLd = {
  "@context": "https://schema.org",
  "@type": ["GymOrHealthClub", "LocalBusiness"],
  name: GYM.name,
  description: GYM.description,
  url: siteUrl,
  telephone: GYM.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: GYM.address.street,
    addressLocality: GYM.address.city,
    addressRegion: GYM.address.state,
    postalCode: GYM.address.pin,
    addressCountry: "IN",
  },
  openingHours: ["Mo-Sa 06:00-22:00", "Su 07:00-13:00"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: GYM.rating.toString(),
    reviewCount: GYM.reviewCount.toString(),
  },
  sameAs: [GYM.instagramUrl],
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
