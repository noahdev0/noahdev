import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail, MapPin, Send } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Magnetic, Spotlight, Tilt } from "@/components/Interactive";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { awards, earlier, experience, featured, profile, stack, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

function SectionHeading({ id, index, title, intro }: { id: string; index: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-sm text-primary">{index}</p>
      <h2 id={id} className="font-mono text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}

function StackChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((t) => (
        <li key={t} className="rounded-full border bg-background/60 px-3 py-1 font-mono text-xs text-muted-foreground">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Screenshot({ project, className }: { project: Project; className?: string }) {
  if (!project.image) return null;
  const alt = `Screenshot of ${project.name}`;
  return (
    <div className={cn("relative overflow-hidden rounded-lg border bg-muted", className)}>
      <Image
        src={project.image.light}
        alt={alt}
        width={1918}
        height={902}
        className="h-full w-full object-cover object-top dark:hidden"
      />
      <Image
        src={project.image.dark}
        alt={alt}
        width={1918}
        height={902}
        className="hidden h-full w-full object-cover object-top dark:block"
      />
    </div>
  );
}

function ProjectCard({ project, large }: { project: Project; large?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-6 rounded-2xl border bg-card p-6 transition-colors hover:border-primary/60 md:p-8",
        large && "md:grid md:grid-cols-2 md:items-center md:gap-10"
      )}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span>{project.year}</span>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {new URL(project.href).hostname}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          )}
        </div>
        <div>
          <h3 className="font-mono text-2xl font-bold">{project.name}</h3>
          <p className="mt-1 font-medium text-primary">{project.tagline}</p>
        </div>
        <p className="text-muted-foreground">{project.description}</p>
        {project.highlights.length > 0 && (
          <ul className="space-y-2 text-sm">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-2">
          <StackChips items={project.stack} />
        </div>
      </div>
      {large && <Screenshot project={project} className="aspect-[16/10]" />}
    </article>
  );
}

export default function Home() {
  const [main, ...rest] = featured;

  return (
    <>
      {/* Hero */}
      <Spotlight className="overflow-hidden" aria-labelledby="hero-title">
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div
          className="pointer-events-none absolute left-1/2 top-[-10rem] -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
          aria-hidden
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.4fr_1fr] md:pb-28 md:pt-24">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.role} at {profile.company}
            </p>
            <h1 id="hero-title" className="font-mono text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
              I build software
              <br />
              people <span className="text-primary">run their business on.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I&apos;m {profile.name}, a full-stack developer from Algeria. I ship e-commerce platforms, offline-first apps and
              desktop software, from the database to the last pixel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link
                  href="#work"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  See my work
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/cv"
                  className="inline-flex h-12 items-center gap-2 rounded-full border px-6 font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden />
                  Download CV
                </Link>
              </Magnetic>
            </div>
            <div className="mt-8 flex items-center gap-2">
              {[
                {
                  href: profile.github,
                  label: "GitHub",
                  icon: <GithubIcon className="h-5 w-5" />,
                },
                {
                  href: profile.linkedin,
                  label: "LinkedIn",
                  icon: <LinkedinIcon className="h-5 w-5" />,
                },
                {
                  href: `mailto:${profile.email}`,
                  label: "Email",
                  icon: <Mail className="h-5 w-5" aria-hidden />,
                },
                {
                  href: profile.telegram,
                  label: "Telegram",
                  icon: <Send className="h-5 w-5" aria-hidden />,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <Tilt max={6} className="rounded-[1.75rem]">
              <div
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/40 to-transparent blur-2xl"
                aria-hidden
              />
              <Image
                src="/about.jpg"
                alt={`Portrait of ${profile.name}`}
                width={744}
                height={988}
                priority
                className="aspect-[4/5] w-full rounded-[1.75rem] border object-cover"
              />
              <div className="absolute -bottom-5 left-5 flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm shadow-lg">
                <MapPin className="h-4 w-4 text-primary" aria-hidden />
                {profile.location}
              </div>
            </Tilt>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-16">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-4">
            {[
              ["2022", "Shipping to production since"],
              ["AR · FR · EN", "Interfaces I build in"],
              ["2", "Hackathons won"],
              ["Web · Mobile · Desktop", "Platforms I ship to"],
            ].map(([value, label]) => (
              <div key={label} className="bg-background p-6">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-mono text-xl font-bold md:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Spotlight>

      {/* Work */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28" aria-labelledby="work">
        <SectionHeading
          id="work"
          index="01 / Work"
          title="Selected work"
          intro="Software for merchants, Quran teachers, shop owners and a clinic."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal className="md:col-span-3">
            <Tilt max={2}>
              <ProjectCard project={main} large />
            </Tilt>
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <Tilt>
                <ProjectCard project={p} />
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-muted-foreground">Earlier projects</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {earlier.map((p) => (
              <Tilt key={p.name}>
                <article className="flex h-full flex-col gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/60">
                  <Screenshot project={p} className="aspect-[16/8]" />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-mono text-lg font-bold">{p.name}</h4>
                      <p className="text-sm text-muted-foreground">{p.tagline}</p>
                    </div>
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.name}`}
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors hover:border-primary hover:text-primary"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </div>
                  <StackChips items={p.stack} />
                </article>
              </Tilt>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Experience */}
      <section className="border-y bg-card/40" aria-labelledby="experience">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-28">
          <div>
            <SectionHeading id="experience" index="02 / Experience" title="Where I've worked" />
            <Reveal>
              <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-muted-foreground">Awards</h3>
              <ul className="space-y-3">
                {awards.map((a) => (
                  <li key={a} className="rounded-xl border bg-background p-4 text-sm">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <ol className="relative space-y-10 border-l pl-8">
            {experience.map((job, i) => (
              <li key={job.company} className="relative">
                <Reveal delay={i * 0.08}>
                  <span
                    className={cn(
                      "absolute -left-[2.4rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background",
                      i === 0 ? "bg-primary" : "bg-muted-foreground"
                    )}
                    aria-hidden
                  />
                  <p className="font-mono text-sm text-muted-foreground">{job.period}</p>
                  <h3 className="mt-1 text-xl font-semibold">
                    {job.role} <span className="text-primary">· {job.company}</span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-muted-foreground">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28" aria-labelledby="stack">
        <SectionHeading
          id="stack"
          index="03 / Stack"
          title="Tools I've shipped with"
          intro="What I have used at Feeef and in my own projects: web apps and APIs, Rust services, Flutter apps and desktop software."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.05} className="rounded-2xl border bg-card p-6">
              <h3 className="mb-4 font-mono text-sm font-semibold text-primary">{g.group}</h3>
              <StackChips items={g.items} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-6 pb-24" aria-labelledby="contact">
        <Reveal className="relative overflow-hidden rounded-3xl border bg-card px-6 py-16 text-center md:px-16">
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative">
            <p className="font-mono text-sm text-primary">04 / Contact</p>
            <h2 id="contact" className="mx-auto mt-3 max-w-2xl font-mono text-3xl font-bold tracking-tight md:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              I&apos;m open to freelance work and interesting collaborations. Tell me what you&apos;re building.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {profile.email}
                </a>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full border bg-background px-6 font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  Send a message
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
