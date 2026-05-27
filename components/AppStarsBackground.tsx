import type { ReactNode } from "react";

type AppStarsBackgroundProps = {
  children: ReactNode;
};

export function AppStarsBackground({ children }: AppStarsBackgroundProps) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#010120]">
      <div className="terrain-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(200,246,249,0.08),transparent_35%),linear-gradient(180deg,rgba(1,1,32,0.4),#010120_70%)]" />
      <div className="pointer-events-none absolute left-0 top-28 h-px w-full rotate-[-8deg] bg-white/[0.05]" />
      <div className="pointer-events-none absolute right-0 top-72 h-px w-full rotate-[6deg] bg-white/[0.04]" />
      <div className="relative z-10 flex min-h-dvh flex-col text-white antialiased">
        {children}
      </div>
    </div>
  );
}
