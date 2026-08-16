import { HeroSection } from "@/components/hero-section";
import { ProofStrip } from "@/components/proof-strip";
import { ServicesSection } from "@/components/services-section";

/**
 * Renders the portfolio homepage.
 *
 * @returns {React.ReactNode} The homepage content.
 */
export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProofStrip />
      <ServicesSection />
    </main>
  );
}
