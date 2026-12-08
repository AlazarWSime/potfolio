import { profile } from "@/data/profile";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const link = "text-accent underline underline-offset-4";
  return (
    <section>
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-5 max-w-lg text-lg text-muted">
        I'm open to backend and full-stack internships. The fastest way to reach me is email.
      </p>
      <dl className="mt-8 space-y-3">
        <div className="grid sm:grid-cols-[7rem_1fr]">
          <dt className="text-muted">Email</dt>
          <dd><a className={link} href={`mailto:${profile.email}`}>{profile.email}</a></dd>
        </div>
        <div className="grid sm:grid-cols-[7rem_1fr]">
          <dt className="text-muted">GitHub</dt>
          <dd><a className={link} href={profile.github}>github.com/AlazarWSime</a></dd>
        </div>
        <div className="grid sm:grid-cols-[7rem_1fr]">
          <dt className="text-muted">LinkedIn</dt>
          <dd><a className={link} href={profile.linkedin}>linkedin.com/in/alazar-w-sime</a></dd>
        </div>
      </dl>
    </section>
  );
}
