"use client";

import { useEffect, useState } from "react";

import { cn, encodePublicPath } from "@/lib/utils";

const posterCache = new Map<string, Promise<string | null>>();

function captureCenterFrame(src: string): Promise<string | null> {
  const encodedSrc = encodePublicPath(src);
  const cached = posterCache.get(encodedSrc);
  if (cached) return cached;

  const promise = new Promise<string | null>((resolve) => {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = encodedSrc;

    let settled = false;

    const finish = (poster: string | null) => {
      if (settled) return;
      settled = true;
      video.src = "";
      resolve(poster);
    };

    const capture = () => {
      if (!video.videoWidth || !video.videoHeight) {
        finish(null);
        return;
      }

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");
      if (!context) {
        finish(null);
        return;
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      try {
        finish(canvas.toDataURL("image/jpeg", 0.85));
      } catch {
        finish(null);
      }
    };

    const onLoadedMetadata = () => {
      const seekTime =
        Number.isFinite(video.duration) && video.duration > 0
          ? video.duration / 2
          : 0.5;
      video.currentTime = seekTime;
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata, { once: true });
    video.addEventListener("seeked", capture, { once: true });
    video.addEventListener("error", () => finish(null), { once: true });
  });

  posterCache.set(encodedSrc, promise);
  return promise;
}

type VideoThumbnailProps = {
  src: string;
  alt: string;
  className?: string;
};

export function VideoThumbnail({ src, alt, className }: VideoThumbnailProps) {
  const [poster, setPoster] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    void captureCenterFrame(src).then((frame) => {
      if (!cancelled) {
        setPoster(frame);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-muted", className)}>
      {poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full animate-pulse bg-muted" />
      )}
    </div>
  );
}
