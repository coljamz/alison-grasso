"use client";

import { VideoProvider } from "@/data/projects";
import { buildPlayerSrc } from "@/lib/video";

interface LightboxPlayerProps {
  provider: VideoProvider;
  videoId: string;
  videoHash?: string;
  title: string;
}

export default function LightboxPlayer({
  provider,
  videoId,
  videoHash,
  title,
}: LightboxPlayerProps) {
  const src = buildPlayerSrc(provider, videoId, videoHash);
  if (!src) return null;

  return (
    <div className="relative w-full bg-black">
      <div className="relative aspect-video w-full">
        <iframe
          src={src}
          className="absolute inset-0 h-full w-full"
          style={{ border: 0 }}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
      </div>
    </div>
  );
}
