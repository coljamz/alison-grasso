"use client";

import { useMemo, useState } from "react";
import { Project, ProjectType, projectTypes, projects } from "@/data/projects";
import TypeFilterHeader from "./TypeFilterHeader";
import VideoPreview from "./VideoPreview";

const ROW_GRID =
  "grid grid-cols-[1.8fr_1.2fr_0.8fr] items-center sm:grid-cols-[2.4fr_1.3fr_1.3fr_0.9fr]";
const LABEL =
  "text-[11px] tracking-[0.1em] text-[#ededed] sm:text-xs";
const VALUE =
  "text-[11px] tracking-[0.1em] text-[#ededed]/80 sm:text-xs";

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
    <div className="relative w-full pb-24 font-[family-name:var(--font-shippori)]">
      <div className="flex justify-end px-4 pb-5 sm:px-5">
        <a
          href="/api/work/export"
          download="alison-grasso-all-work.xlsx"
          className={`${VALUE} transition-opacity hover:text-[#ededed]`}
        >
          Download spreadsheet
        </a>
      </div>

      <div
        className={`${ROW_GRID} border-y border-[#ededed]/25 bg-black ${LABEL}`}
      >
        <span className="px-4 py-4 sm:px-5">TITLE</span>
        <span className="px-4 py-4 sm:px-5">CLIENT</span>
        <span className="hidden px-5 py-4 sm:inline">DIRECTOR</span>
        <span className="flex justify-end px-4 py-4 sm:justify-start sm:px-5">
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
              className={`${ROW_GRID} group relative block cursor-pointer border-b border-[#ededed]/15 bg-black ${VALUE} transition-colors ${
                isHovered
                  ? "text-[#ededed]"
                  : ""
              }`}
            >
              <span className="truncate px-4 py-4 pr-2 text-[#ededed] sm:px-5">
                {project.title}
              </span>
              <span className="truncate px-4 py-4 pr-2 sm:px-5">
                {project.client}
              </span>
              <span className="hidden truncate px-5 py-4 pr-2 sm:inline">
                {project.director}
              </span>
              <span className="truncate px-4 py-4 text-right sm:px-5 sm:text-left">
                {project.type}
              </span>

              {isHovered && (
                <span
                  className="pointer-events-none absolute bottom-0 left-0 top-0 w-0.5 bg-[#ededed]"
                />
              )}
            </RowTag>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className={`${VALUE} p-6 text-center`}>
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
