"use client";

import type { ReactNode } from "react";
import { StarsBackground } from "@/components/ui/stars";

type AppStarsBackgroundProps = {
  children: ReactNode;
};

export function AppStarsBackground({ children }: AppStarsBackgroundProps) {
  return (
    <StarsBackground
      className="min-h-dvh w-full"
      starColor="rgba(226, 232, 240, 0.18)"
      factor={0.012}
      speed={82}
    >
      <div className="pointer-events-none absolute inset-0 bg-black/58" />
      <div className="relative z-10 flex min-h-dvh flex-col text-zinc-100 antialiased">
        {children}
      </div>
    </StarsBackground>
  );
}
