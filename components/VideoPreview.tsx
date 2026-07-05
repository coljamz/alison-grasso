"use client";

import { Project } from "@/data/projects";

interface VideoPreviewProps {
  project: Project;
  x: number;
  y: number;
  flipX: boolean;
  flipY: boolean;
}

const PREVIEW_WIDTH = 340;
const PREVIEW_HEIGHT = 191;

function buildVimeoSrc(videoId: string, hash?: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    muted: "1",
    loop: "1",
    background: "1",
    byline: "0",
    title: "0",
    portrait: "0",
    autopause: "0",
  });
  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
}

function buildYoutubeSrc(videoId: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: videoId,
    controls: "0",
    modestbranding: "1",
    rel: "0",
    playsinline: "1",
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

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

  return (
    <div
      className="pointer-events-none fixed z-50 overflow-hidden border border-accent/60 bg-black shadow-[0_0_0_1px_rgba(255,70,47,0.15),0_20px_60px_rgba(0,0,0,0.8)]"
      style={style}
    >
      {project.provider === "vimeo" && project.videoId ? (
        <iframe
          key={project.id}
          src={buildVimeoSrc(project.videoId, project.videoHash)}
          className="h-full w-full"
          allow="autoplay; fullscreen"
          title={project.title}
        />
      ) : project.provider === "youtube" && project.videoId ? (
        <iframe
          key={project.id}
          src={buildYoutubeSrc(project.videoId)}
          className="h-full w-full"
          allow="autoplay; fullscreen"
          title={project.title}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-black px-4 text-center">
          <span className="font-[family-name:var(--font-vcr)] text-xs tracking-[0.2em] text-accent">
            NO PREVIEW
          </span>
          <span className="font-[family-name:var(--font-vcr)] text-[11px] tracking-[0.05em] text-[#8a8a8a]">
            {project.externalUrl ? "click to view externally" : project.title}
          </span>
        </div>
      )}
    </div>
  );
}
