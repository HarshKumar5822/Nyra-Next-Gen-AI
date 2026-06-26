import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
});

function BlogPage() {
  const posts = [
    {
      title: "How We Processed 1.4 Million Stream Events in 380ms",
      excerpt:
        "A deep dive into our vectorized pipeline parser engine written in Rust, utilizing SIMD instructions and column-oriented schemas.",
      date: "June 18, 2026",
      author: "Emma Vance",
    },
    {
      title: "Introducing Schema-Aware Self-Healing Pipelines",
      excerpt:
        "Why rigid ETL models break under modern API iterations, and how LLM-reasoner agents heal database transactions on the fly.",
      date: "May 29, 2026",
      author: "Dr. Kenji Sato",
    },
  ];

  return (
    <PageShell
      title="Nyra Blog"
      subtitle="Technical deep dives, database design patterns, and AI research updates."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {posts.map((post) => (
          <article
            key={post.title}
            className="glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full card-hover"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--muted)]">
                {post.date}
              </span>
              <h3 className="text-lg font-semibold font-mono text-[color:var(--arctic)] mt-3 leading-snug">
                {post.title}
              </h3>
              <p className="text-sm text-[color:var(--muted)] mt-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[color:var(--muted)]">
              <span>By {post.author}</span>
              <a href="#read" className="text-[color:var(--forsythia)] hover:underline">
                Read post →
              </a>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
