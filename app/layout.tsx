import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import SchemaOrg from "@/components/SchemaOrg";
import UniversalLoader from "@/components/UniversalLoader";
import { NavigationProvider } from "@/components/NavigationProvider";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mrsahidmechanic.com"),

  title: {
    default: "Mr Sahid Mechanic | Vehicle Electrician in Daman",
    template: "%s | Mr Sahid Mechanic",
  },

  description:
    "Mr Sahid Mechanic provides on-road vehicle electrical repair services in Daman, Vapi and nearby areas. Truck, car, bus, battery, alternator, self motor and wiring services available till 12 AM.",

  keywords: [
    "vehicle electrician Daman",
    "car electrician",
    "truck electrical repair",
    "breakdown service",
    "battery replacement",
    "alternator repair",
    "auto electrician Vapi",
    "on road mechanic",
    "emergency mechanic Daman",
    "vehicle wiring repair",
  ],

  authors: [{ name: "Mr Sahid Mechanic" }],
  creator: "Mr Sahid Mechanic",
  publisher: "Mr Sahid Mechanic",

  formatDetection: {
    telephone: true,
  },

  // =========================
  // FAVICON / WEBSITE ICON
  // =========================
  icons: {
    icon: [
      {
        url: "/images/mr-sahid-logo.png",
        type: "image/png",
      },
    ],
    shortcut: "/images/mr-sahid-logo.png",
    apple: "/images/mr-sahid-logo.png",
  },

  // =========================
  // OPEN GRAPH
  // =========================
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mrsahidmechanic.com",
    siteName: "Mr Sahid Mechanic",

    title: "Mr Sahid Mechanic | Vehicle Electrician in Daman",

    description:
      "On-road vehicle electrical repair services in Daman, Vapi and Silvassa. Available 24x7 till 12 AM.",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mr Sahid Mechanic - Vehicle Electrical Service",
      },
    ],
  },

  // =========================
  // TWITTER / X
  // =========================
  twitter: {
    card: "summary_large_image",

    title: "Mr Sahid Mechanic | Vehicle Electrician in Daman",

    description:
      "On-road vehicle electrical repair services in Daman, Vapi and Silvassa.",

    images: ["/images/og-image.jpg"],
  },

  // =========================
  // SEO ROBOTS
  // =========================
  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // =========================
  // GOOGLE VERIFICATION
  // =========================
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },

  // =========================
  // CANONICAL
  // =========================
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
  <body className="font-sans min-h-screen flex flex-col">

    <UniversalLoader />

    <SchemaOrg />

    <Navbar />

    <main className="flex-1">
      {children}
    </main>

    <Footer />

    <StickyBottomBar />

  </body>
</html>
  );
}