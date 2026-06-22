"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-device";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeaderProps) {
  const isMobile = useIsMobile();

  const container = {
    hidden: {},
    show: {
      transition: {
        // Half stagger on mobile — fewer layout shifts in the same time window
        staggerChildren: isMobile ? 0.04 : 0.08,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: isMobile ? 20 : 40,
      // Always include filter in both states so Framer Motion always
      // animates it to blur(0px) — avoids blur getting "stuck" when
      // isMobile flips after the animation has already started.
      filter: isMobile ? "blur(0px)" : "blur(8px)",
    },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: isMobile ? 0.45 : 0.7,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className={cn(
        "mb-20 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <motion.div
        variants={item}
        className={cn(
          "mb-5 flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-10 bg-gradient-to-r from-primary to-primary/20" />
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-primary">
          {label}
        </p>
        <span className="hidden h-px w-10 bg-gradient-to-l from-primary/40 to-transparent sm:block" />
      </motion.div>

      <motion.h2
        variants={item}
        className="text-4xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={item}
          className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
