"use client";

import { useEffect, useState } from "react";
import { VideoProvider } from "@/data/projects";
import { buildEmbedSrc, buildThumbnailSrc } from "@/lib/video";

interface VideoEmbedProps {
  provider: VideoProvider;
  videoId: string;
  videoHash?: string;
  title: string;
  active: boolean;
  keepLoaded?: boolean;
  className?: string;
  iframeClassName?: string;
  thumbnailClassName?: string;
}

export default function VideoEmbed({
  provider,
  videoId,
  videoHash,
  title,
  active,
  keepLoaded = false,
  className,
  iframeClassName,
  thumbnailClassName,
}: VideoEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const [everActivated, setEverActivated] = useState(false);

  const shouldLoad = active || (keepLoaded && everActivated);
  const thumbnailSrc = buildThumbnailSrc(provider, videoId);
  const embedSrc = buildEmbedSrc(provider, videoId, videoHash);

  useEffect(() => {
    if (active) setEverActivated(true);
  }, [active]);

  useEffect(() => {
    if (!shouldLoad) setLoaded(false);
  }, [shouldLoad, videoId]);

  if (!embedSrc) return null;

  return (
    <div className={className}>
      {thumbnailSrc && (
        <img
          src={thumbnailSrc}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? "opacity-0" : "opacity-100"
          } ${thumbnailClassName ?? ""}`}
        />
      )}

      {shouldLoad && (
        <iframe
          key={videoId}
          src={embedSrc}
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${iframeClassName ?? ""}`}
          style={{ border: 0 }}
          allow="autoplay; fullscreen"
          title={title}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
