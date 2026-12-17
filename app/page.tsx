import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import SiteNav from "@/components/SiteNav";
import { getProjectById, homepagePickIds, sizzleReel } from "@/data/projects";

export default function Home() {
  const picks = homepagePickIds
    .map(getProjectById)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="min-h-screen bg-black">
      <SiteNav />
      <Hero video={sizzleReel} />
      <div className="relative z-10 bg-black">
        <ProjectGrid projects={picks} />
      </div>
    </main>
  );
}
