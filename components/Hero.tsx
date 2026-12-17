import { buildVimeoBackgroundSrc, buildYoutubeBackgroundSrc } from "@/lib/video";
import { VideoProvider } from "@/data/projects";

interface HeroProps {
  title?: string;
  variant?: "script" | "mono";
  video?: {
    provider: VideoProvider;
    videoId?: string;
    videoHash?: string;
  };
}

export default function Hero({ title, variant = "script", video }: HeroProps) {
  const src =
    video?.provider === "vimeo" && video.videoId
      ? buildVimeoBackgroundSrc(video.videoId, video.videoHash)
      : video?.provider === "youtube" && video.videoId
        ? buildYoutubeBackgroundSrc(video.videoId)
        : undefined;

  return (
    <div className="sticky top-0 z-0 flex h-[90vh] w-full items-center justify-center overflow-hidden bg-black">
      {src ? (
        <iframe
          src={src}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            border: 0,
            width: "100vw",
            height: "56.25vw" /* 16:9 */,
            minWidth: "177.78vh" /* 16:9 */,
            minHeight: "100vh",
          }}
          allow="autoplay; fullscreen"
          title={title ?? "Alison Grasso"}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a1a1a] to-black" />
      )}

      <div className="pointer-events-none absolute inset-0 bg-black/35" />

      {title && (
        <h1
          className={
            variant === "script"
              ? "relative z-10 px-6 text-center font-[family-name:var(--font-shippori)] text-[clamp(2.4rem,9vw,6.5rem)] leading-none text-accent"
              : "relative z-10 px-6 text-center font-[family-name:var(--font-shippori)] text-[clamp(2.5rem,10vw,7rem)] font-bold uppercase leading-none tracking-tight text-[#ededed]"
          }
        >
          {title}
        </h1>
      )}
    </div>
  );
}
