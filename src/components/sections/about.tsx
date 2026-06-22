"use client";

import { motion } from "framer-motion";
import { MapPin, Download } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { siteConfig } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Delivered", value: "15+" },
  { label: "Technologies", value: "20+" },
  { label: "Certifications", value: "5" },
];

export function About() {
  const isMobile = useIsMobile();

  return (
    <section id="about" className="section-shell relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
      <div className="section-glow" aria-hidden="true" />
      <div className="section-container">
        <SectionHeader
          label="About"
          title="Crafting digital experiences that matter"
          description="I turn ideas into robust, scalable applications — from pixel-perfect interfaces to battle-tested APIs."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: isMobile ? 0 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: isMobile ? 0.5 : 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-7"
          >
            <p className="text-lg leading-[1.8] text-muted-foreground">{siteConfig.description}</p>
            <p className="text-lg leading-[1.8] text-muted-foreground">
              With expertise spanning the entire MERN stack and cloud platforms like AWS, Azure, and Snowflake, I bring a holistic approach to software development — balancing clean architecture with rapid delivery.
            </p>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
                <MapPin className="h-3.5 w-3.5 text-primary" />
              </div>
              <span>{siteConfig.location}</span>
            </div>
            <Magnetic strength={0.3}>
              <Button variant="outline" asChild>
                <a href="/resume.pdf" download>
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: isMobile ? 20 : 40, scale: isMobile ? 1 : 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: isMobile ? 0.4 : 0.6,
                  delay: i * (isMobile ? 0.05 : 0.1),
                  ease: [0.16, 1, 0.3, 1],
                }}
                {...(!isMobile && { whileHover: { y: -6 } })}
              >
                <div className="fx-card rounded-2xl p-7 text-center">
                  <p className="hero-heading-animated text-4xl font-bold">{stat.value}</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
