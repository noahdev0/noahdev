"use client";
import { Printer } from "lucide-react";
import { awards, earlier, experience, featured, profile, stack } from "@/lib/content";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-7 break-inside-avoid">
      <h2 className="mb-3 border-b-2 border-green-700 pb-1 text-lg font-bold uppercase tracking-wide text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export default function CvPage() {
  const links = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { label: "github.com/noahdev0", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: new URL(profile.site).hostname, href: profile.site },
  ];

  return (
    <div className="mx-auto max-w-4xl p-8 text-[15px] leading-relaxed md:p-12 print:p-0">
      <button
        onClick={() => window.print()}
        className="fixed bottom-6 right-6 flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-green-800 print:hidden"
      >
        <Printer size={18} aria-hidden />
        Save as PDF
      </button>

      <header className="mb-8">
        <h1 className="text-4xl font-bold">{profile.legalName}</h1>
        <p className="mt-1 text-xl font-semibold text-green-700">
          {profile.role} · {profile.location}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-green-700 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <Section title="Summary">
        <p>{profile.summary}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-5">
          {experience.map((job) => (
            <div key={job.company} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold">
                  {job.role} · {job.company}
                </h3>
                <span className="text-sm text-slate-600">{job.period}</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="space-y-4">
          {[...featured, ...earlier].map((p) => (
            <div key={p.name} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold">
                  {p.name} <span className="font-normal text-slate-600">· {p.tagline}</span>
                </h3>
                <span className="text-sm text-slate-600">{p.year}</span>
              </div>
              <p>{p.description}</p>
              <p className="text-sm text-slate-600">{p.stack.join(" · ")}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr]">
          {stack.map((g) => (
            <div key={g.group} className="contents">
              <dt className="font-semibold">{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Awards">
        <ul className="list-disc space-y-0.5 pl-5">
          {awards.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
