import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import {projects, type Project} from '../utils/projects';

const ProjectImage = ({project}: {project: Project}) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? ''}
        loading="lazy"
        className="aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
      />
    );
  }

  // Placeholder until a screenshot is added in src/utils/projects.ts.
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-ink-soft">
      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl transition-colors duration-500 group-hover:bg-accent/20" />
      <div className="absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
      <span className="relative font-display text-5xl font-bold tracking-tight text-cloud/15">
        {project.monogram}
        <span className="text-accent/40">.</span>
      </span>
    </div>
  );
};

const Projects = () => {
  return (
    <div className="relative">
      <div className="section-shell">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Things I've built"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            // With an odd count, the last card fills the whole row in the
            // two-column (md) layout, so lay it out side by side there.
            const wide = projects.length % 2 === 1 && i === projects.length - 1;
            return (
              <Reveal
                key={project.id}
                delay={i * 0.06}
                className={wide ? 'md:col-span-2 lg:col-span-1' : undefined}>
                <article
                  className={`group flex h-full flex-col rounded-2xl border border-line bg-ink-card/60 p-5 transition-colors duration-300 hover:border-accent/40 ${
                    wide
                      ? 'md:flex-row md:items-start md:gap-4 lg:flex-col lg:gap-0'
                      : ''
                  }`}>
                  <div
                    className={wide ? 'w-full md:w-1/2 lg:w-full' : 'w-full'}>
                    <ProjectImage project={project} />
                  </div>

                  <div
                    className={`flex flex-1 flex-col self-stretch px-2 pb-2 pt-6 ${
                      wide ? 'md:pt-2 lg:pt-6' : ''
                    }`}>
                    <p className="font-mono text-xs text-accent">
                      {project.context}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-cloud">
                      {project.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-cloud">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {project.links.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="link-underline font-mono text-xs uppercase tracking-widest">
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;
