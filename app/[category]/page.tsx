import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import SiteNav from "@/components/SiteNav";
import { categories, getCategoryBySlug } from "@/data/categories";
import { hasPlayableVideo, projects } from "@/data/projects";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryProjects = projects.filter((p) => p.type === category.type);
  const heroProject = categoryProjects.find(hasPlayableVideo);

  return (
    <main className="min-h-screen bg-black">
      <SiteNav />
      <Hero
        title={category.label}
        variant="mono"
        video={
          heroProject
            ? {
                provider: heroProject.provider,
                videoId: heroProject.videoId,
                videoHash: heroProject.videoHash,
              }
            : undefined
        }
      />
      <div className="relative z-10 bg-black">
        <ProjectGrid projects={categoryProjects} />
      </div>
    </main>
  );
}
