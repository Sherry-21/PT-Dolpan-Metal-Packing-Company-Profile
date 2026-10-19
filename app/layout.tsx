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

export const metadata: Metadata = {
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
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "PT Dolpan Metal Packing Indonesia",
    title: "PT Dolpan Metal Packing Indonesia | Solusi Kemasan Logam Berkualitas",
    description:
      "Produsen dan manufaktur kemasan kaleng dan logam terpercaya di Indonesia. Solusi packaging kustom presisi tinggi untuk berbagai kebutuhan industri.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Dolpan Metal Packing Indonesia",
    description:
      "Produsen dan manufaktur kemasan kaleng dan logam terpercaya di Indonesia.",
  },
};

export default function RootLayout({
  children, 
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="bg-white">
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
