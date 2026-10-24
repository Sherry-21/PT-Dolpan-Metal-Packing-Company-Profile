import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import LoadingScreen from "@/components/loading-screen";
import { Toaster } from "sonner";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ptdolpan.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "PT Dolpan Metal Packing Indonesia | Solusi Kemasan Logam Berkualitas",
    template: "%s | PT Dolpan Metal Packing Indonesia",
  },
  description:
    "Produsen dan manufaktur kemasan kaleng dan logam terpercaya di Indonesia. Menyediakan berbagai solusi packaging kustom berkualitas tinggi dengan teknologi modern.",
  keywords: [
    "PT Dolpan Metal Packing Indonesia",
    "kemasan logam",
    "pabrik kaleng",
    "metal packaging indonesia",
    "tin packaging",
    "kemasan kaleng custom",
    "can manufacturer indonesia",
    "solusi kemasan industri",
  ],
  authors: [{ name: "PT Dolpan Metal Packing Indonesia" }],
  creator: "PT Dolpan Metal Packing Indonesia",
  publisher: "PT Dolpan Metal Packing Indonesia",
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
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "PT Dolpan Metal Packing Indonesia",
    title: "PT Dolpan Metal Packing Indonesia | Solusi Kemasan Logam Berkualitas",
    description:
      "Produsen dan manufaktur kemasan kaleng dan logam terpercaya di Indonesia. Solusi packaging kustom presisi tinggi untuk berbagai kebutuhan industri.",
    images: [
      {
        url: "/image/logo.png",
        width: 512,
        height: 512,
        alt: "Logo PT Dolpan Metal Packing Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Dolpan Metal Packing Indonesia | Solusi Kemasan Logam Berkualitas",
    description:
      "Produsen dan manufaktur kemasan kaleng dan logam terpercaya di Indonesia.",
    images: ["/image/logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "PT Dolpan Metal Packing Indonesia",
  url: siteUrl,
  logo: `${siteUrl}/image/logo.png`,
  image: `${siteUrl}/image/logo.png`,
  description:
    "Produsen dan manufaktur kemasan kaleng dan logam terpercaya di Indonesia. Menyediakan berbagai solusi packaging kustom berkualitas tinggi dengan teknologi modern.",
  telephone: "+6285219990809",
  email: "marketing.ptdolpan@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Kawasan JIPS industrial Blok V5A-B Wonokerto, Jl. Raya Semarang - Demak No. km 14, RW. 7, Kec. Karangtengah",
    addressLocality: "Kabupaten Demak",
    addressRegion: "Jawa Tengah",
    postalCode: "59561",
    addressCountry: "ID",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
};

export default function RootLayout({
  children, 
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="bg-white">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-white`}
      >
        <LoadingScreen />
        <Navbar />
        <ScrollToTop />
        <Toaster position="top-right" richColors closeButton />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
        <Footer />
      </body>
    </html>
  );
}
