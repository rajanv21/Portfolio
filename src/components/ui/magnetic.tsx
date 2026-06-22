"use client";

import { useIsMobile } from "@/hooks/use-device";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const isMobile = useIsMobile();
  const { ref, onMouseMove, onMouseLeave } = useMagnetic(strength);

  // Touch devices have no hover/mousemove — skip the entire magnetic effect
  // and render children directly to avoid getBoundingClientRect overhead
  if (isMobile) {
    return <div className={cn("inline-block", className)}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn("inline-block transition-transform duration-200 ease-out", className)}
    >
      {children}
    </div>
  );
}
