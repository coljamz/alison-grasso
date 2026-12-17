import { Project } from "@/data/projects";
import ProjectTile from "./ProjectTile";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-[2px] border-t-[2px] border-black bg-black sm:grid-cols-2">
      {projects.map((project, index) => (
        <div
          key={project.id}
          className={index % 3 === 2 ? "sm:col-span-2" : undefined}
        >
          <ProjectTile project={project} />
        </div>
      ))}
    </div>
  );
}
