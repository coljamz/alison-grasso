import { VideoProvider } from "@/data/projects";

export function buildVimeoBackgroundSrc(videoId: string, hash?: string) {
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

export function buildYoutubeBackgroundSrc(videoId: string) {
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

export function buildVimeoThumbnailSrc(videoId: string) {
  return `https://vumbnail.com/${videoId}.jpg`;
}

export function buildYoutubeThumbnailSrc(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function buildThumbnailSrc(
  provider: VideoProvider,
  videoId: string,
): string | undefined {
  if (provider === "vimeo") return buildVimeoThumbnailSrc(videoId);
  if (provider === "youtube") return buildYoutubeThumbnailSrc(videoId);
  return undefined;
}

export function buildYoutubePlayerSrc(videoId: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export function buildVimeoPlayerSrc(videoId: string, hash?: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    title: "0",
    byline: "0",
    portrait: "0",
  });
  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
}

export function buildPlayerSrc(
  provider: VideoProvider,
  videoId: string,
  videoHash?: string,
): string | undefined {
  if (provider === "vimeo") return buildVimeoPlayerSrc(videoId, videoHash);
  if (provider === "youtube") return buildYoutubePlayerSrc(videoId);
  return undefined;
}

export function buildEmbedSrc(
  provider: VideoProvider,
  videoId: string,
  videoHash?: string,
): string | undefined {
  if (provider === "vimeo") return buildVimeoBackgroundSrc(videoId, videoHash);
  if (provider === "youtube") return buildYoutubeBackgroundSrc(videoId);
  return undefined;
}
