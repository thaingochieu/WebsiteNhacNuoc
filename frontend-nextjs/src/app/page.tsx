import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TechFeaturesSection />
        <FeaturedProjectsSection projects={featuredProjects} />
        <ServicePackagesSection />
      </main>
      <Footer />
    </div>
  );
}
