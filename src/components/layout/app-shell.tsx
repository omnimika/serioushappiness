"use client";

import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AudioProvider } from "@/components/player/audio-provider";
import { GlobalPlayer } from "@/components/player/global-player";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <AudioProvider>
      <SiteHeader />
      <main className="flex-1 pb-[var(--player-offset,5.5rem)] transition-[padding] duration-300">
        {children}
      </main>
      <SiteFooter />
      <GlobalPlayer />
    </AudioProvider>
  );
}
