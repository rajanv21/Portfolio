import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden="true" />
      <div className="section-container py-14">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-xl font-bold tracking-tight">{siteConfig.name}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{siteConfig.role}</p>
          </div>

          <div className="flex items-center gap-5">
            {[
              { href: `https://github.com/${siteConfig.github}`, icon: GitHubIcon, label: "GitHub" },
              { href: siteConfig.linkedin, icon: LinkedInIcon, label: "LinkedIn" },
              { href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:text-foreground hover:shadow-[0_0_24px_oklch(0.74_0.2_276/0.15)]"
                aria-label={label}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <p>
            Built with{" "}
            <Link href="https://nextjs.org" className="transition-colors hover:text-primary">Next.js</Link>
            , Tailwind CSS &amp; Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
