"use client";

import { useEffect } from "react";
import { getProjectById, hasPlayableVideo } from "@/data/projects";
import {
  buildProjectCredits,
  getProjectPresentation,
  getProjectSummary,
} from "@/lib/project";
import LightboxPlayer from "@/components/LightboxPlayer";
import { ProjectDetailLayout } from "@/components/lightbox/ProjectDetail";

interface ProjectLightboxProps {
  projectId: string | null;
  onClose: () => void;
}

export default function ProjectLightbox({
  projectId,
  onClose,
}: ProjectLightboxProps) {
  const project = projectId ? getProjectById(projectId) : undefined;
  const open = Boolean(project);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!project) return null;

  const presentation = getProjectPresentation(project);
  const credits = buildProjectCredits(project, presentation);
  const summary = getProjectSummary(project, presentation);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-black"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div className="flex shrink-0 items-center justify-end px-6 py-6 sm:px-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="relative flex h-6 w-6 items-center justify-center"
        >
          <span className="absolute h-[2px] w-6 rotate-45 bg-[#ededed]" />
          <span className="absolute h-[2px] w-6 -rotate-45 bg-[#ededed]" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {hasPlayableVideo(project) && project.videoId && (
          <LightboxPlayer
            provider={project.provider}
            videoId={project.videoId}
            videoHash={project.videoHash}
            title={project.title}
          />
        )}

        <ProjectDetailLayout
          credits={credits}
          blurb={summary}
          laurels={project.laurels}
        />
      </div>
    </div>
  );
}
