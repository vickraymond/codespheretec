import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import HeroSection from "@/components/sections/HeroSection";
import TechnologyStrip from "@/components/sections/TechnologyStrip";
import ServicesSection from "@/components/sections/ServicesSection";
import ServiceOffersSection from "@/components/sections/ServiceOffersSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <TechnologyStrip />
        <ServicesSection />
        <ServiceOffersSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
