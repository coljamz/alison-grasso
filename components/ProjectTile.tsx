"use client";

import { useState } from "react";
import { Project, hasLightbox, hasPlayableVideo } from "@/data/projects";
import { useProjectLightbox } from "@/components/ProjectLightboxProvider";
import VideoEmbed from "./VideoEmbed";

export default function ProjectTile({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const { openProject } = useProjectLightbox();
  const playable = hasPlayableVideo(project);
  const opensLightbox = hasLightbox(project);

  function handleClick() {
    if (opensLightbox) openProject(project.id);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-[#141414] text-left"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1c1c1c] to-black transition-opacity duration-300 group-hover:opacity-0" />

      {playable && project.videoId && (
        <VideoEmbed
          provider={project.provider}
          videoId={project.videoId}
          videoHash={project.videoHash}
          title={project.title}
          active={hovered}
          keepLoaded
          className="pointer-events-none absolute inset-0"
          iframeClassName="scale-[1.15] object-cover"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="pointer-events-none absolute inset-0 flex items-start justify-between p-4 sm:p-5">
        <span className="max-w-[60%] truncate font-[family-name:var(--font-shippori)] text-[11px] tracking-[0.1em] text-[#ededed] sm:text-xs">
          {project.director !== "\u2014" ? project.director : project.title}
        </span>
        <span className="max-w-[35%] truncate text-right font-[family-name:var(--font-shippori)] text-[11px] tracking-[0.1em] text-[#ededed]/80 sm:text-xs">
          {project.client !== "\u2014" ? project.client : project.type}
        </span>
      </div>

      {!playable && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-[family-name:var(--font-shippori)] text-[10px] tracking-[0.2em] text-[#8a8a8a]">
            {project.title}
          </span>
        </div>
      )}
    </button>
  );
}
