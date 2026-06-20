import type { GitHubRepo, GitHubStats, GitHubUser } from "@/types/github";
import { siteConfig } from "./data";

const GITHUB_API = "https://api.github.com";

async function fetchGitHub<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${GITHUB_API}${path}`, {
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-rajan",
      },
    });
    if (!res.ok) return null;
    return res.json() as Promise<T>;
  } catch {
    return null;
  }
}

function getTopLanguages(repos: GitHubRepo[]) {
  const counts: Record<string, number> = {};
  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] ?? 0) + 1;
    }
  }
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

const fallbackUser: GitHubUser = {
  login: siteConfig.github,
  name: siteConfig.name,
  avatar_url: `https://github.com/${siteConfig.github}.png`,
  html_url: `https://github.com/${siteConfig.github}`,
  public_repos: 12,
  followers: 25,
  following: 30,
  created_at: "2020-01-01T00:00:00Z",
  bio: siteConfig.role,
};

const fallbackRepos: GitHubRepo[] = [
  {
    id: 1,
    name: "portfolio",
    description: "Personal portfolio built with Next.js",
    html_url: `https://github.com/${siteConfig.github}`,
    stargazers_count: 5,
    forks_count: 2,
    language: "TypeScript",
    topics: ["nextjs", "portfolio"],
    updated_at: new Date().toISOString(),
  },
];

export async function getGitHubStats(): Promise<GitHubStats> {
  const [user, repos] = await Promise.all([
    fetchGitHub<GitHubUser>(`/users/${siteConfig.github}`),
    fetchGitHub<GitHubRepo[]>(
      `/users/${siteConfig.github}/repos?sort=updated&per_page=100`,
    ),
  ]);

  const resolvedUser = user ?? fallbackUser;
  const resolvedRepos = repos ?? fallbackRepos;

  const totalStars = resolvedRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = resolvedRepos.reduce((sum, r) => sum + r.forks_count, 0);

  return {
    user: resolvedUser,
    repos: resolvedRepos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6),
    totalStars,
    totalForks,
    topLanguages: getTopLanguages(resolvedRepos),
  };
}
