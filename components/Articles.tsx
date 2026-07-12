import { getMediumArticles } from "@/lib/medium";
import { siteConfig } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ArrowUpRight, BookOpen } from "lucide-react";

export default async function Articles() {
  const articles = await getMediumArticles();

  return (
    <section id="articles" className="py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Writing"
          title="Latest Articles"
          description="Thoughts on Java, cloud architecture, and enterprise systems — published on Medium."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.url + i} delay={i * 0.08}>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                </div>
                <h3 className="mb-2 line-clamp-2 font-semibold leading-snug">{article.title}</h3>
                <p className="mb-4 line-clamp-3 flex-1 text-sm text-muted">{article.excerpt}</p>
                {article.date && (
                  <span className="font-mono text-xs text-muted">{article.date}</span>
                )}
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <a
            href={siteConfig.social.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary/10"
          >
            View all articles on Medium
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
