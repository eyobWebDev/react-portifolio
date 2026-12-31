import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

export interface Project {
  number: string;
  name: string;
  type: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
  github: string;
}

export default function ProjectCard({
  project
}: {
  project: Project;
}) {
  return (
    <article className="group grid gap-6 border-b border-slate-700/30 py-9 sm:grid-cols-[220px_1fr] sm:gap-8">
      <div className="overflow-hidden rounded-md border border-slate-700/30 bg-slate-800/50">
        <img
          src={project.image}
          alt={`${project.name} project preview`}
          loading="lazy"
          className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-36"
        />
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-teal-300">
            {project.number}
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            {project.type}
          </span>
        </div>

        <h3 className="flex items-center gap-2 text-xl font-semibold text-slate-200 transition-colors group-hover:text-teal-300 sm:text-2xl">
          {project.name}
          <ArrowUpRight
            size={19}
            className="project-arrow shrink-0"
          />
        </h3>

        <p className="mt-4 text-base leading-7 text-slate-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="skill-tag">
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="text-slate-400 transition-colors hover:text-teal-300"
            >
              <FaGithub size={21} />
            </a>
          )}

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.name}`}
              className="text-slate-400 transition-colors hover:text-teal-300"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}