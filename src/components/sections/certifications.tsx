"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Code2, Database, Server } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { certifications } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-device";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  snowflake: <Database className="h-5 w-5" />,
  azure: <Cloud className="h-5 w-5" />,
  aws: <Server className="h-5 w-5" />,
  java: <Code2 className="h-5 w-5" />,
  devops: <Award className="h-5 w-5" />,
};

const certAccents = [
  "from-violet-600/25 to-purple-950/10",
  "from-blue-600/25 to-sky-950/10",
  "from-amber-600/25 to-orange-950/10",
  "from-emerald-600/25 to-teal-950/10",
  "from-rose-600/25 to-pink-950/10",
];

export function Certifications() {
  const isMobile = useIsMobile();

  return (
    <section id="certifications" className="section-shell relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
      <div className="section-glow" aria-hidden="true" />

      <div className="section-container relative">
        <SectionHeader
          label="Certifications"
          title="Validated expertise"
          description="Industry-recognized credentials across cloud, AI, and full-stack development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{
                opacity: 0,
                y: isMobile ? 25 : 50,
                // No scale on mobile — avoids composite layer churn
                scale: isMobile ? 1 : 0.95,
              }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: isMobile ? 0.45 : 0.7,
                delay: i * (isMobile ? 0.06 : 0.1),
                ease: [0.16, 1, 0.3, 1],
              }}
              {...(!isMobile && { whileHover: { y: -8 } })}
              className="group h-full"
              onMouseMove={isMobile ? undefined : (e) => {
                const el = e.currentTarget;
                const rect = el.getBoundingClientRect();
                el.style.setProperty("--mouse-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
                el.style.setProperty("--mouse-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
              }}
            >
              <div className="fx-card relative flex h-full flex-col overflow-hidden rounded-2xl p-7">
                <div className="fx-card-glow" />
                <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100", certAccents[i % certAccents.length])} />

                <Badge variant="secondary" className="absolute right-5 top-5 z-10 font-mono text-[10px] tracking-widest">
                  {cert.year}
                </Badge>

                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/25 to-primary/5 text-primary transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_40px_oklch(0.74_0.2_276/0.3)]">
                  {iconMap[cert.icon] ?? <Award className="h-5 w-5" />}
                </div>

                <div className="relative flex-1">
                  <h3 className="pr-14 text-lg font-semibold leading-snug tracking-tight transition-colors duration-300 group-hover:text-primary">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground">{cert.issuer}</p>
                </div>

                <div className="relative mt-6 h-px w-full bg-gradient-to-r from-primary/40 via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
