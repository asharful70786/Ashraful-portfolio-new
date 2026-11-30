import { HeroSection } from "@/components/hero-section";
import { ClientGallerySection } from "@/components/client-gallery-section";
import { ContactSection } from "@/components/contact-section";
import { FooterSection } from "@/components/footer-section";
import { FaqSection } from "@/components/faq-section";
import { ServicesSection } from "@/components/services-section";
// import { VideoTestimonialsSection } from "@/components/video-testimonials-section";
import {
  faqs,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  socialLinks,
} from "./site-config";

const personId = `${siteUrl}/#person`;
const serviceId = `${siteUrl}/#service`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: siteName,
      jobTitle: "Full Stack Developer",
      url: siteUrl,
      image: `${siteUrl}/ashraful-hero.png`,
      sameAs: socialLinks.map(({ href }) => href),
      knowsAbout: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
      worksFor: {
        "@type": "Organization",
        name: "FavFly Studio",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": serviceId,
      name: "Ashraful Momin — Web Design & Full Stack Development Services",
      url: siteUrl,
      description: siteDescription,
      areaServed: "Worldwide",
      provider: { "@id": personId },
      serviceType: ["UI/UX Design", "Website Development", "Custom SaaS Development"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      publisher: { "@id": personId },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      name: "Frequently Asked Questions",
      url: `${siteUrl}/#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: [{ "@id": personId }, { "@id": serviceId }],
      mainEntity: { "@id": personId },
    },
  ],
};

/**
 * Renders the portfolio homepage.
 *
 * @returns {React.ReactNode} The homepage content.
 */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <HeroSection />
        <ClientGallerySection />
        <ServicesSection />
        {/* <VideoTestimonialsSection /> */}
        <FaqSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
