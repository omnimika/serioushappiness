"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { getAlbumById } from "@/lib/music";
import type { Album, Track } from "@/lib/types";
import { encodePublicPath } from "@/lib/utils";

type QueueItem = Track & { album: Album };

type AudioContextValue = {
  queue: QueueItem[];
  currentTrack: QueueItem | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  playAlbum: (albumId: string, trackIndex?: number) => void;
  playTrack: (albumId: string, trackId: string) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  seek: (time: number) => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTrack = queue[currentIndex] ?? null;

  const loadQueue = useCallback((items: QueueItem[], startIndex = 0) => {
    setQueue(items);
    setCurrentIndex(startIndex);
    setIsPlaying(true);
  }, []);

  const playAlbum = useCallback(
    (albumId: string, trackIndex = 0) => {
      const album = getAlbumById(albumId);
      if (!album) return;

      const items = album.tracks.map((track) => ({ ...track, album }));
      loadQueue(items, trackIndex);
    },
    [loadQueue],
  );

  const playTrack = useCallback(
    (albumId: string, trackId: string) => {
      const album = getAlbumById(albumId);
      if (!album) return;

      const index = album.tracks.findIndex((track) => track.id === trackId);
      if (index === -1) return;

      playAlbum(albumId, index);
    },
    [playAlbum],
  );

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const playNext = useCallback(() => {
    if (queue.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % queue.length);
    setIsPlaying(true);
  }, [queue.length]);

  const playPrevious = useCallback(() => {
    if (queue.length === 0) return;
    const audio = audioRef.current;
    if (progress > 3 && audio) {
      audio.currentTime = 0;
      setProgress(0);
      return;
    }
    setCurrentIndex((prev) => (prev - 1 + queue.length) % queue.length);
    setIsPlaying(true);
  }, [progress, queue.length]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setProgress(time);
  }, []);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => playNext();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.pause();
    };
  }, [playNext]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = encodePublicPath(currentTrack.src);
    audio.load();
    setProgress(0);
    setDuration(0);

    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const value = useMemo(
    () => ({
      queue,
      currentTrack,
      isPlaying,
      progress,
      duration,
      playAlbum,
      playTrack,
      togglePlay,
      playNext,
      playPrevious,
      seek,
    }),
    [
      queue,
      currentTrack,
      isPlaying,
      progress,
      duration,
      playAlbum,
      playTrack,
      togglePlay,
      playNext,
      playPrevious,
      seek,
    ],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
}
