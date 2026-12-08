import { projects } from "@/data/projects";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <div className="mt-10 space-y-12">
        {projects.map((p) => (
          <article key={p.title}>
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-muted">{p.description}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px]">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-0.5 text-sm text-muted">{t}</li>
              ))}
            </ul>
            {(p.github || p.live) && (
              <p className="mt-4 flex gap-5 text-sm">
                {p.github && <a className="text-accent underline underline-offset-4" href={p.github}>Source on GitHub</a>}
                {p.live && <a className="text-accent underline underline-offset-4" href={p.live}>Live site</a>}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
