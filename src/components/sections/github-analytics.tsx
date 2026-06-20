import Image from "next/image";
import { ExternalLink, GitFork, Star, Users } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getGitHubStats } from "@/lib/github";
import { siteConfig } from "@/lib/data";

export async function GitHubAnalytics() {
  const stats = await getGitHubStats();
  const { user, repos, totalStars, totalForks, topLanguages } = stats;

  const metrics = [
    { label: "Repositories", value: user.public_repos, icon: null },
    { label: "Total Stars", value: totalStars, icon: Star },
    { label: "Total Forks", value: totalForks, icon: GitFork },
    { label: "Followers", value: user.followers, icon: Users },
  ];

  return (
    <section id="github" className="section-shell relative">
      <div className="section-glow" aria-hidden="true" />
      <div className="section-container">
        <SectionHeader
          label="GitHub"
          title="Open source activity"
          description={`Live analytics from @${siteConfig.github} — repositories, stars, and top languages.`}
        />

        <div className="fx-card mb-12 flex flex-col items-center gap-8 rounded-2xl p-8 sm:flex-row sm:p-10">
          <Image
            src={user.avatar_url}
            alt={user.name ?? user.login}
            width={104}
            height={104}
            className="rounded-full border-2 border-primary/30 shadow-[0_0_40px_oklch(0.74_0.2_276/0.2)]"
          />
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-2xl font-bold tracking-tight">{user.name ?? user.login}</h3>
            <p className="mt-2 text-muted-foreground">@{user.login} · {user.bio ?? siteConfig.role}</p>
            <Button variant="outline" size="sm" className="mt-5" asChild>
              <a href={user.html_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                View Profile
              </a>
            </Button>
          </div>
        </div>

        <div className="mb-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="fx-card rounded-2xl p-6 text-center">
              {metric.icon && <metric.icon className="mx-auto mb-3 h-5 w-5 text-primary" />}
              <p className="hero-heading-animated text-3xl font-bold">{metric.value}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>

        {topLanguages.length > 0 && (
          <div className="mb-12">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">Top Languages</h3>
            <div className="flex flex-wrap gap-2.5">
              {topLanguages.map((lang) => (
                <Badge key={lang.name} variant="secondary" className="font-mono text-xs tracking-wide">
                  {lang.name} ({lang.count})
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <div key={repo.id} className="fx-card group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <h4 className="text-base font-semibold tracking-tight">
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                  {repo.name}
                </a>
              </h4>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {repo.description ?? "No description"}
              </p>
              <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_6px_var(--glow)]" />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5" />{repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork className="h-3.5 w-3.5" />{repo.forks_count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
