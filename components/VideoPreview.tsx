"use client";

import { Project } from "@/data/projects";
import VideoEmbed from "./VideoEmbed";

interface VideoPreviewProps {
  project: Project;
  x: number;
  y: number;
  flipX: boolean;
  flipY: boolean;
}

const PREVIEW_WIDTH = 340;
const PREVIEW_HEIGHT = 191;

export default function VideoPreview({
  project,
  x,
  y,
  flipX,
  flipY,
}: VideoPreviewProps) {
  const style: React.CSSProperties = {
    width: PREVIEW_WIDTH,
    height: PREVIEW_HEIGHT,
    left: flipX ? x - PREVIEW_WIDTH - 24 : x + 24,
    top: flipY ? y - PREVIEW_HEIGHT - 16 : y + 16,
  };

  const hasVideo =
    (project.provider === "vimeo" || project.provider === "youtube") &&
    project.videoId;

  return (
    <div
      className="pointer-events-none fixed z-50 overflow-hidden border-2 border-row-hover-bg bg-black shadow-[0_0_0_1px_rgba(255,41,22,0.2),0_20px_60px_rgba(0,0,0,0.8)]"
      style={style}
    >
      {hasVideo ? (
        <VideoEmbed
          provider={project.provider}
          videoId={project.videoId!}
          videoHash={project.videoHash}
          title={project.title}
          active
          className="relative h-full w-full"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-black px-4 text-center">
          <span className="font-[family-name:var(--font-shippori)] text-xs font-bold tracking-[0.2em] text-row-hover-bg">
            NO PREVIEW
          </span>
          <span className="font-[family-name:var(--font-shippori)] text-[11px] tracking-[0.05em] text-[#8a8a8a]">
            {project.externalUrl ? "click to view externally" : project.title}
          </span>
        </div>
      )}
    </div>
  );
}
