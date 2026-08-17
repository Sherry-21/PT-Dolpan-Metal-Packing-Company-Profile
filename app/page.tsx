import Navbar from '@/components/navbar';
import HeroSection from '@/components/hero-section';
import VisionMissionSection from '@/components/vision-mission-section';
import ProductsSection from '@/components/products-section';
import TestimonialsSection from '@/components/testimonials-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';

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
