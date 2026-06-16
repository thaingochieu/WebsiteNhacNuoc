import { HeroSection } from "@/components/marketing/HeroSection";
import { TechFeaturesSection } from "@/components/marketing/TechFeaturesSection";
import { FeaturedProjectsSection } from "@/components/marketing/FeaturedProjectsSection";
import { ServicePackagesSection } from "@/components/marketing/ServicePackagesSection";
import { SEED_PROJECTS } from "@/lib/seed-data";
import type { Project } from "@/types";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const featuredProjects = SEED_PROJECTS.filter((p) => p.isFeatured).slice(0, 3) as unknown as Project[];

  return (
    <>
      <HeroSection />
      <TechFeaturesSection />
      <FeaturedProjectsSection projects={featuredProjects} />
      <ServicePackagesSection />
    </>
  );
}

