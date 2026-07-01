"use client";

import { Maximize, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn, encodePublicPath } from "@/lib/utils";

import { VideoThumbnail } from "@/components/content/video-thumbnail";

type VideoItem = {
  src: string;
  title: string;
  poster?: string;
  number?: string;
};

function getVideoNumber(video: VideoItem, index: number): string {
  return video.number ?? String(index + 1).padStart(2, "0");
}

type VideoGalleryBlockProps = {
  videos: VideoItem[];
};

export function VideoGalleryBlock({ videos }: VideoGalleryBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playlistActiveRef = useRef(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeVideo = videos[activeIndex];

  const playCurrent = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      playlistActiveRef.current = true;
      playCurrent();
    } else {
      playlistActiveRef.current = false;
      video.pause();
      setIsPlaying(false);
    }
  }, [playCurrent]);

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await container.requestFullscreen();
    }
  }, []);

  const selectVideo = useCallback(
    (index: number) => {
      playlistActiveRef.current = true;
      setActiveIndex(index);
    },
    [],
  );

  const advancePlaylist = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % videos.length);
  }, [videos.length]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.load();

    if (playlistActiveRef.current) {
      playCurrent();
    }
  }, [activeIndex, playCurrent]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      if (playlistActiveRef.current) {
        advancePlaylist();
      } else {
        setIsPlaying(false);
      }
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
    };
  }, [activeIndex, advancePlaylist]);

  if (videos.length === 0) return null;

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className={cn(
          "group relative overflow-hidden rounded-2xl bg-black",
          isFullscreen && "flex h-full w-full flex-col justify-center",
        )}
      >
        <video
          ref={videoRef}
          key={activeVideo.src}
          className={cn(
            "w-full bg-black",
            isFullscreen ? "max-h-full object-contain" : "aspect-video object-contain",
          )}
          src={encodePublicPath(activeVideo.src)}
          poster={activeVideo.poster ? encodePublicPath(activeVideo.poster) : undefined}
          playsInline
          preload="metadata"
          onClick={togglePlay}
        />

        <div
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20",
            "opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100",
            isPlaying && "sm:opacity-0",
          )}
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="truncate font-display text-lg text-white sm:text-xl">
              {activeVideo.title}
            </p>
            <p className="text-xs text-white/70">
              {getVideoNumber(activeVideo, activeIndex)} · {activeVideo.title}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            >
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {videos.map((video, index) => (
          <button
            key={`${video.src}-${index}`}
            type="button"
            onClick={() => selectVideo(index)}
            className={cn(
              "group/thumb overflow-hidden rounded-xl border-2 text-left transition-all",
              activeIndex === index
                ? "border-accent"
                : "border-border/60 hover:border-border",
            )}
          >
            <div className="relative aspect-video bg-muted">
              <VideoThumbnail
                src={video.src}
                alt={`${video.title} preview`}
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-black/25 transition-colors group-hover/thumb:bg-black/10" />
              <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white">
                {getVideoNumber(video, index)}
              </span>
            </div>
            <p className="px-3 py-2 text-sm font-medium">{video.title}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
