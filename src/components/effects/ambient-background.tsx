"use client";

import { useIsMobile } from "@/hooks/use-device";

export function AmbientBackground() {
  const isMobile = useIsMobile();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      {/* Only render orb-3 and orb-4 on desktop — they add blur layers on mobile for no benefit */}
      {!isMobile && <div className="ambient-orb ambient-orb-3" />}
      {!isMobile && <div className="ambient-orb ambient-orb-4" />}
      <div className="global-noise absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,oklch(0.72_0.19_276/0.08),transparent_50%)]" />
    </div>
  );
}
