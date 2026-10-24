import type { Metadata } from "next";
import HeroSection from '@/components/hero-section';
import VisionMissionSection from '@/components/vision-mission-section';
import ProductsSection from '@/components/products-section';
import TestimonialsSection from '@/components/testimonials-section';
import ContactSection from '@/components/contact-section';

export const metadata: Metadata = {
  title: "Beranda | Solusi Kemasan Logam Berkualitas",
  description:
    "Selamat datang di PT Dolpan Metal Packing Indonesia. Kami menghadirkan solusi kemasan logam inovatif, presisi, dan berkualitas tinggi untuk kebutuhan bisnis dan industri Anda.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PT Dolpan Metal Packing Indonesia | Solusi Kemasan Logam Berkualitas",
    description:
      "Solusi kemasan logam inovatif, aman, dan berstandar internasional untuk berbagai industri.",
  },
};

export default function Home() {
  return (
    <main className="w-full bg-white">  
      <HeroSection />
      <VisionMissionSection />
      <ProductsSection />
      {/* <TestimonialsSection /> */}
      <ContactSection />
    </main>
  );
}
