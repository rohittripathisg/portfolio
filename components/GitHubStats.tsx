import { getTopRepos } from "@/lib/github";
import { githubUsername, siteConfig } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Star, GitFork, ArrowUpRight } from "lucide-react";

export default async function GitHubStats() {
  const repos = await getTopRepos();

  return (
    <section id="github" className="py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Open Source"
          title="GitHub Activity"
          description="A live snapshot of my repositories and contribution stats."
        />

        <Reveal className="mb-10 flex flex-col items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&hide_border=true&theme=transparent&count_private=true`}
            alt="GitHub stats"
            className="w-full max-w-xl"
            loading="lazy"
          />
        </Reveal>

        {repos.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, i) => (
              <Reveal key={repo.name} delay={i * 0.08}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{repo.name}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                  </div>
                  <p className="mb-4 line-clamp-2 flex-1 text-sm text-muted">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.2} className="mt-10 text-center">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary/10"
          >
            View full GitHub profile
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
