"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { navLinks, siteConfig } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Progress bar — kept on mobile but no spring smoothing so it's a simple scaleX */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-primary via-violet-400 to-cyan-400"
        style={{ scaleX: scrollYProgress }}
      />

      <div
        className={cn(
          "transition-all duration-500",
          scrolled ? "py-2" : "py-0",
        )}
      >
        <nav
          className={cn(
            "section-container flex h-14 items-center justify-between transition-all duration-500 lg:h-16",
            scrolled && "nav-pill mt-2 rounded-2xl px-4 lg:px-6",
          )}
        >
          <Link href="/" className="group flex items-center gap-0.5 text-lg font-bold tracking-tight">
            <span className="text-foreground transition-colors duration-300 group-hover:text-primary">RV</span>
            <span className="text-primary">.</span>
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-all duration-300 hover:bg-white/[0.06] hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <Magnetic strength={0.3}>
              <Button variant="ghost" size="icon" asChild>
                <a href={`https://github.com/${siteConfig.github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic strength={0.35}>
              <Button variant="glow" size="sm" asChild>
                <a href="#contact">Hire Me</a>
              </Button>
            </Magnetic>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            // Shorter animation on mobile
            transition={{ duration: isMobile ? 0.2 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-4 overflow-hidden rounded-2xl border border-white/[0.08] md:hidden"
          >
            <ul className="flex flex-col gap-1 p-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  // Reduced stagger on mobile: 0.05 → 0.03
                  transition={{ delay: i * (isMobile ? 0.03 : 0.05) }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <Button variant="glow" asChild className="w-full">
                  <a href="#contact" onClick={() => setMobileOpen(false)}>Hire Me</a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
