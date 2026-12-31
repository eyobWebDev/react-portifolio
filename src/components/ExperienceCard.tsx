
import { ArrowUpRight } from "lucide-react";

interface ExperienceCardProps {
  period: string;
  title: string;
  company: string;
  description: string;
  technologies: string[];
}

export default function ExperienceCard({
  period,
  title,
  company,
  description,
  technologies
}: ExperienceCardProps) {
  return (
    <article className="group grid gap-3 rounded-lg p-5 -mx-5 md:grid-cols-[135px_1fr] hover:bg-slate-800/30 transition-colors">
      <span className="section-label pt-1 text-slate-500">
        {period}
      </span>

      <div>
        <h3 className="font-semibold text-slate-200 group-hover:text-teal-300 transition-colors">
          {title}
          <span className="text-slate-400"> · {company}</span>
          <ArrowUpRight
            size={15}
            className="inline ml-2 text-slate-500"
          />
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map(tech => (
            <span key={tech} className="skill-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
