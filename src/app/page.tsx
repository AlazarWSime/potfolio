import Link from "next/link";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section>
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl text-accent">{profile.role}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-8 flex gap-3 text-sm">
          <Link href="/projects" className="rounded-md bg-accent px-4 py-2 font-medium text-bg">
            See projects
          </Link>
          <Link href="/contact" className="rounded-md border border-line px-4 py-2 hover:border-accent">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-lg font-semibold">Currently</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {profile.experience.slice(0, 2).map((e) => (
            <li key={e.org} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
              <span>{e.title}, {e.org}</span>
              <span className="text-sm text-muted">{e.period}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-lg font-semibold">Selected projects</h2>
        <ul className="mt-4 space-y-2">
          {projects.slice(0, 3).map((p) => (
            <li key={p.title}>
              <Link href="/projects" className="hover:text-accent">{p.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
