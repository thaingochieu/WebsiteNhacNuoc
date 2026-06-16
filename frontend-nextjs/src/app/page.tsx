import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/marketing/HeroSection";
import { TechFeaturesSection } from "@/components/marketing/TechFeaturesSection";
import { FeaturedProjectsSection } from "@/components/marketing/FeaturedProjectsSection";
import { ServicePackagesSection } from "@/components/marketing/ServicePackagesSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TechFeaturesSection />
        <FeaturedProjectsSection />
        <ServicePackagesSection />
      </main>
      <Footer />
    </div>
  );
}
