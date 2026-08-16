import { HeroSection } from "@/components/hero-section";
import { ProofStrip } from "@/components/proof-strip";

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
    </main>
  );
}
