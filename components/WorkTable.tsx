"use client";

import { useMemo, useState } from "react";
import { Project, ProjectType, projectTypes, projects } from "@/data/projects";
import TypeFilterHeader from "./TypeFilterHeader";
import VideoPreview from "./VideoPreview";

const ROW_GRID =
  "grid grid-cols-[2.2fr_1.4fr_1.4fr_1fr] sm:grid-cols-[2.4fr_1.3fr_1.3fr_0.9fr] items-center gap-4";

function projectHref(project: Project) {
  if (project.externalUrl) return project.externalUrl;
  if (project.provider === "vimeo" && project.videoId) {
    return `https://vimeo.com/${project.videoId}`;
  }
  if (project.provider === "youtube" && project.videoId) {
    return `https://youtu.be/${project.videoId}`;
  }
  return undefined;
}

export default function WorkTable() {
  const [activeType, setActiveType] = useState<ProjectType | "All">("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const filtered = useMemo(() => {
    if (activeType === "All") return projects;
    return projects.filter((p) => p.type === activeType);
  }, [activeType]);

  const hoveredProject = filtered.find((p) => p.id === hoveredId) ?? null;

  const viewportWidth =
    typeof window !== "undefined" ? window.innerWidth : 1440;
  const viewportHeight =
    typeof window !== "undefined" ? window.innerHeight : 900;
  const flipX = pointer.x > viewportWidth - 380;
  const flipY = pointer.y > viewportHeight - 220;

  function handleRowMouseMove(e: React.MouseEvent, id: string) {
    setHoveredId(id);
    setPointer({ x: e.clientX, y: e.clientY });
  }

  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 pb-24">
      <div
        className={`${ROW_GRID} border-b border-line pb-3 text-[11px] sm:text-xs tracking-[0.15em] text-[#8a8a8a]`}
      >
        <span>TITLE</span>
        <span>CLIENT</span>
        <span className="hidden sm:inline">DIRECTOR</span>
        <span className="flex justify-end sm:justify-start">
          <TypeFilterHeader
            types={projectTypes}
            active={activeType}
            onChange={setActiveType}
          />
        </span>
      </div>

      <div onMouseLeave={() => setHoveredId(null)}>
        {filtered.map((project) => {
          const href = projectHref(project);
          const isHovered = hoveredId === project.id;
          const RowTag = href ? "a" : "div";
          const rowProps = href
            ? { href, target: "_blank", rel: "noopener noreferrer" }
            : {};

          return (
            <RowTag
              key={project.id}
              {...rowProps}
              onMouseMove={(e: React.MouseEvent) =>
                handleRowMouseMove(e, project.id)
              }
              onMouseEnter={(e: React.MouseEvent) =>
                handleRowMouseMove(e, project.id)
              }
              className={`${ROW_GRID} group relative cursor-pointer border-b border-line/70 py-3.5 text-sm sm:text-[15px] transition-colors ${
                isHovered ? "bg-accent/10" : "hover:bg-white/[0.03]"
              }`}
            >
              <span
                className={`truncate pr-2 transition-colors ${
                  isHovered ? "text-accent" : "text-[#ededed]"
                }`}
              >
                {project.title}
              </span>
              <span className="truncate pr-2 text-[#ededed]/75">
                {project.client}
              </span>
              <span className="hidden truncate pr-2 text-[#ededed]/75 sm:inline">
                {project.director}
              </span>
              <span className="truncate text-[#ededed]/55 text-xs sm:text-sm">
                {project.type}
              </span>

              {isHovered && (
                <span
                  className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-accent"
                  style={{ left: -14, top: "50%", transform: "translateY(-50%)" }}
                />
              )}
            </RowTag>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-xs tracking-[0.15em] text-[#8a8a8a]">
          NO PROJECTS FOUND
        </p>
      )}

      {hoveredProject && (
        <VideoPreview
          project={hoveredProject}
          x={pointer.x}
          y={pointer.y}
          flipX={flipX}
          flipY={flipY}
        />
      )}
    </div>
  );
}
