import { ProjectGallery } from "@/components/marketing/ProjectGallery";
import type { Project } from "@/types";

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/projects`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export const metadata = { title: "Dự Án Thực Tế — Smart Fountain" };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-white pt-28 pb-16">
      <div className="container mx-auto px-6">
        {/* Page header */}
        <div className="mb-14">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">Portfolio</div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Dự án thực tế
          </h1>
          <p className="text-gray-500 text-base mt-3 max-w-xl leading-relaxed">
            Những công trình nhạc nước đã hoàn thiện và đang vận hành — từ nhà ở đến resort, công viên.
          </p>
        </div>
        <ProjectGallery projects={projects} />
      </div>
    </div>
  );
}
