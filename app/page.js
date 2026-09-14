import { HeroSection } from "@/components/hero-section";
import { ClientGallerySection } from "@/components/client-gallery-section";
import { ContactSection } from "@/components/contact-section";
import { FooterSection } from "@/components/footer-section";
import { FaqSection } from "@/components/faq-section";
import { ProofStrip } from "@/components/proof-strip";
import { ServicesSection } from "@/components/services-section";
import { VideoTestimonialsSection } from "@/components/video-testimonials-section";

/**
 * Renders the portfolio homepage.
 *
 * @returns {React.ReactNode} The homepage content.
 */
export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <ClientGallerySection />
        <ProofStrip />
        <ServicesSection />
        <VideoTestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
