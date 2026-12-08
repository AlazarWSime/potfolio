import { profile } from "@/data/profile";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="space-y-14">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">About</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{profile.summary}</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Skills</h2>
        <dl className="mt-4 space-y-3">
          {profile.skills.map((s) => (
            <div key={s.group} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
              <dt className="text-muted">{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Experience</h2>
        <div className="mt-5 space-y-8">
          {profile.experience.map((e) => (
            <article key={e.org + e.title}>
              <h3 className="font-medium">{e.title}, {e.org}</h3>
              <p className="text-sm text-muted">{e.period}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px]">
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Education</h2>
        <div className="mt-5 space-y-5">
          {profile.education.map((e) => (
            <article key={e.title}>
              <h3 className="font-medium">{e.title}</h3>
              <p className="text-sm text-muted">{e.period}</p>
              <p className="mt-1 text-[15px]">{e.note}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Leadership</h2>
        <p className="mt-3 leading-relaxed">{profile.leadership}</p>
      </div>
    </section>
  );
}
