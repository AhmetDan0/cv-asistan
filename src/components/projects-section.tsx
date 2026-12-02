import { SectionLabel } from "@/components/section-label";
import { pick, type CvData, type Project } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

export function ProjectsSection({
  cv,
  locale,
  messages,
}: {
  cv: CvData;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <section id="projects" className="scroll-mt-20 border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>{messages.sections.projectsKicker}</SectionLabel>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.01em] sm:text-5xl">
              {messages.sections.projectsTitle}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            {messages.sections.projectsNote}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cv.projects.map((project, index) => (
            <ProjectCard
              key={`${project.name.tr}-${index}`}
              project={project}
              index={index}
              locale={locale}
              messages={messages}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  locale,
  messages,
}: {
  project: Project;
  index: number;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <article className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-line bg-paper p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 sm:p-8">
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-[11px] tracking-[0.12em] text-ink-soft">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
            {messages.project.personal}
          </span>
        </div>

        <h3 className="mt-6 font-display text-3xl leading-tight">
          {pick(project.name, locale)}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          {pick(project.description, locale)}
        </p>
      </div>

      <div>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-soft">
          {messages.project.stack}
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
            >
              {item}
            </li>
          ))}
        </ul>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent underline-offset-4 hover:underline"
          >
            GitHub ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
