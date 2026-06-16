import { HeroSection } from "@/components/marketing/HeroSection";
import { TechFeaturesSection } from "@/components/marketing/TechFeaturesSection";
import { FeaturedProjectsSection } from "@/components/marketing/FeaturedProjectsSection";
import { ServicePackagesSection } from "@/components/marketing/ServicePackagesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechFeaturesSection />
      <FeaturedProjectsSection />
      <ServicePackagesSection />
    </>
  );
}

