"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Mail, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Magnetic } from "@/components/ui/magnetic";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { siteConfig } from "@/lib/data";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/use-device";
import { cn } from "@/lib/utils";

const floatingTech = [
  { label: "React", x: "5%", y: "18%", depth: 1.5, delay: 0, glow: "violet" },
  { label: "Next.js", x: "91%", y: "14%", depth: 1.3, delay: 0.5, glow: "blue" },
  { label: "TypeScript", x: "3%", y: "58%", depth: 1.7, delay: 1.0, glow: "cyan" },
  { label: "Node.js", x: "94%", y: "52%", depth: 1.4, delay: 0.25, glow: "green" },
  { label: "MongoDB", x: "10%", y: "78%", depth: 1.6, delay: 0.8, glow: "emerald" },
  { label: "AWS", x: "88%", y: "74%", depth: 1.2, delay: 1.3, glow: "amber" },
  { label: "Docker", x: "78%", y: "30%", depth: 1.1, delay: 0.7, glow: "blue" },
  { label: "GraphQL", x: "18%", y: "38%", depth: 1.3, delay: 1.1, glow: "pink" },
];

const glowColors: Record<string, string> = {
  violet: "shadow-[0_0_30px_oklch(0.74_0.2_276/0.25)]",
  blue: "shadow-[0_0_30px_oklch(0.68_0.18_220/0.25)]",
  cyan: "shadow-[0_0_30px_oklch(0.7_0.15_200/0.25)]",
  green: "shadow-[0_0_30px_oklch(0.7_0.18_145/0.2)]",
  emerald: "shadow-[0_0_30px_oklch(0.65_0.2_160/0.2)]",
  amber: "shadow-[0_0_30px_oklch(0.75_0.15_75/0.2)]",
  pink: "shadow-[0_0_30px_oklch(0.7_0.2_330/0.2)]",
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  const isMobile = useIsMobile();
  const prefersReduced = usePrefersReducedMotion();

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  // No spring physics on mobile — static values perform better
  const springX = useSpring(parallaxX, isMobile ? { stiffness: 1000, damping: 100 } : { stiffness: 60, damping: 18 });
  const springY = useSpring(parallaxY, isMobile ? { stiffness: 1000, damping: 100 } : { stiffness: 60, damping: 18 });

  const name = siteConfig.name;
  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  useEffect(() => {
    if (!headlineRef.current) return;

    const chars = headlineRef.current.querySelectorAll(".char");

    if (prefersReduced) {
      gsap.set(chars, { opacity: 1, y: 0, rotateX: 0, filter: "none" });
      return;
    }

    if (isMobile) {
      // Mobile: shorter duration, smaller blur, less delay
      gsap.fromTo(
        chars,
        { opacity: 0, y: 40, rotateX: -30, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 0.5,
          stagger: 0.01,
          ease: "power3.out",
          delay: 0.1,
        },
      );
    } else {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 80, rotateX: -60, filter: "blur(12px)" },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.018,
          ease: "power4.out",
          delay: 0.3,
        },
      );
    }
  }, [isMobile, prefersReduced]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      // No-op on mobile — touch devices don't fire mousemove in this pattern
      if (isMobile) return;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMouse({ x, y });
      setSpotlight({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
      parallaxX.set(x * 24);
      parallaxY.set(y * 16);
    },
    [parallaxX, parallaxY, isMobile],
  );

  const handleMouseLeave = useCallback(() => {
    if (isMobile) return;
    setMouse({ x: 0, y: 0 });
    setSpotlight({ x: 50, y: 40 });
    parallaxX.set(0);
    parallaxY.set(0);
  }, [parallaxX, parallaxY, isMobile]);

  const renderChars = (text: string, styleClass: string, offset = 0) =>
    text.split("").map((char, i) => (
      <span
        key={offset + i}
        className={cn("char inline-block", styleClass)}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  // Reduced delays on mobile for faster perceived load
  const d = (desktop: number, mobile: number) => (isMobile ? mobile : desktop);

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden pt-16"
    >
      {/* Aurora + atmosphere */}
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-spot" style={{ width: "50%", height: "45%", top: "10%", right: "5%", background: "radial-gradient(circle, var(--aurora-3), transparent 70%)" }} />
        <div className="aurora-spot" style={{ width: "40%", height: "35%", bottom: "15%", left: "0%", background: "radial-gradient(circle, var(--aurora-1), transparent 70%)", animationDelay: "-5s" }} />
        <div className="aurora-spot" style={{ width: "30%", height: "30%", top: "50%", left: "40%", background: "radial-gradient(circle, var(--aurora-2), transparent 70%)", animationDelay: "-10s" }} />
      </div>

      <div className="page-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="hero-noise pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Center light beam */}
      <div className="hero-beam pointer-events-none absolute inset-x-0 top-0 h-[70%]" aria-hidden="true" />

      {/* Mouse spotlights — static on mobile */}
      <div
        className="hero-spotlight pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(900px circle at ${spotlight.x}% ${spotlight.y}%, oklch(0.74 0.2 276 / 0.14), transparent 50%)`,
        }}
        aria-hidden="true"
      />
      <div
        className="hero-spotlight pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(500px circle at ${100 - spotlight.x}% ${100 - spotlight.y}%, oklch(0.68 0.18 220 / 0.08), transparent 45%)`,
        }}
        aria-hidden="true"
      />

      <HeroCanvas mouse={mouse} isMobile={isMobile} />

      {/* Orbital rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(95vw,760px)] w-[min(95vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]" style={{ animation: "hero-ring-pulse 8s ease-in-out infinite" }} aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(75vw,580px)] w-[min(75vw,580px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/[0.05]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(55vw,420px)] w-[min(55vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.04]" style={{ animation: "hero-ring-pulse 12s ease-in-out infinite reverse" }} aria-hidden="true" />

      {/* Floor glow */}
      <div className="hero-floor-glow pointer-events-none absolute inset-x-0 bottom-0 h-64" aria-hidden="true" />

      {/* Floating tech badges — desktop only (3D parallax is irrelevant on touch) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {floatingTech.map((tech) => (
          <motion.div
            key={tech.label}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: mouse.x * tech.depth * 32,
              y: mouse.y * tech.depth * 24,
            }}
            transition={{
              opacity: { delay: 1.4 + tech.delay, duration: 0.6 },
              scale: { delay: 1.4 + tech.delay, duration: 0.6, type: "spring" },
              x: { type: "spring", stiffness: 80, damping: 20 },
              y: { type: "spring", stiffness: 80, damping: 20 },
            }}
            className={cn(
              "hero-tech-badge absolute rounded-full px-4 py-2",
              glowColors[tech.glow],
            )}
            style={{
              left: tech.x,
              top: tech.y,
              animation: `hero-float ${5 + tech.delay}s ease-in-out infinite`,
              animationDelay: `${tech.delay}s`,
            }}
          >
            <span className="font-mono text-[11px] font-medium tracking-widest text-foreground/75">
              {tech.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center sm:px-6 lg:px-8"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: d(0.7, 0.45), ease: [0.16, 1, 0.3, 1] }}
        >
          <Badge variant="glass" className="mb-12 gap-2.5 px-5 py-2.5 text-sm font-normal shadow-[0_0_40px_oklch(0.74_0.2_276/0.15)]">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 animate-pulse-dot rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </Badge>
        </motion.div>

        <h1
          ref={headlineRef}
          className="font-bold text-foreground"
          aria-label={name}
          style={{ perspective: "1000px" }}
        >
          <span className="display-massive block">
            {renderChars(firstName, "hero-heading-animated")}
          </span>
          <span className="mt-2 block text-[clamp(2.25rem,8vw,5rem)] font-semibold tracking-[-0.04em] sm:mt-3">
            {renderChars(lastName, "hero-heading-sub", firstName.length)}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: d(1, 0.6), delay: d(0.9, 0.4), ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary/70">
            {siteConfig.role}
          </span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: d(0.7, 0.5), delay: d(1.05, 0.5), ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-xl text-base leading-[1.75] text-muted-foreground sm:text-lg"
        >
          {siteConfig.tagline}
        </motion.p>

        {/* Mobile tech strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d(1.2, 0.55) }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 lg:hidden"
        >
          {floatingTech.slice(0, 5).map((tech) => (
            <span key={tech.label} className="hero-tech-badge rounded-full px-3 py-1.5 font-mono text-[10px] text-foreground/60">
              {tech.label}
            </span>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: d(0.8, 0.5), delay: d(1.3, 0.6), ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-14 max-w-2xl"
        >
          <div className="fx-card relative rounded-3xl p-3 sm:p-4">
            <div className="fx-card-glow" style={{ "--mouse-x": `${spotlight.x}%`, "--mouse-y": `${spotlight.y}%` } as React.CSSProperties} />
            <div className="relative flex flex-col gap-3 sm:flex-row">
              <Magnetic strength={0.4} className="flex-1">
                <Button variant="glow" size="lg" asChild className="group h-14 w-full text-base">
                  <a href="#projects">
                    View Projects
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic strength={0.35} className="flex-1">
                <Button variant="outline" size="lg" asChild className="group h-14 w-full text-base backdrop-blur-xl">
                  <a href="#contact">
                    <Mail className="h-4 w-4" />
                    Contact Me
                  </a>
                </Button>
              </Magnetic>
            </div>
            <div className="relative mt-3 flex items-center justify-center gap-6 border-t border-white/[0.06] pt-3">
              <Magnetic strength={0.25}>
                <Button variant="ghost" size="sm" asChild className="group text-muted-foreground hover:text-foreground">
                  <a href={`https://github.com/${siteConfig.github}`} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-mono text-xs tracking-widest">@{siteConfig.github}</span>
                  </a>
                </Button>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d(2.2, 1.0) }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        aria-label="Scroll to about"
      >
        <Magnetic strength={0.5}>
          <div className="glass flex h-12 w-12 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:text-foreground hover:shadow-[0_0_32px_oklch(0.74_0.2_276/0.25)]">
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}>
              <ArrowDown className="h-4 w-4" />
            </motion.div>
          </div>
        </Magnetic>
      </motion.a>
    </section>
  );
}
