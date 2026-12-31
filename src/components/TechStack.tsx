import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPython,
  SiDjango,
  SiSocketdotio
} from "react-icons/si";

import { SiBox } from "react-icons/si";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss,
  vite: SiVite,
  zustand: SiBox,
  node: SiNodedotjs,
  express: SiExpress,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  python: SiPython,
  django: SiDjango,
  socket: SiSocketdotio
};

interface Skill {
  name: string;
  icon: string;
}

function SkillGrid({ skills }: { skills: Skill[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {skills.map((skill) => {
        const Icon = iconMap[skill.icon];

        return (
          <div
            key={skill.name}
            className="group flex min-h-[76px] items-center gap-5 rounded-md border border-slate-700/30 bg-[#1e293b] px-6 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/30 hover:bg-[#26364b]"
          >
            {Icon && (
              <Icon
                size={25}
                className="shrink-0 text-teal-300 transition-transform group-hover:scale-110"
              />
            )}

            <span className="text-base font-medium text-slate-200 sm:text-lg">
              {skill.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function TechStack({
  skills
}: {
  skills: {
    frontend: Skill[];
    backend: Skill[];
  };
}) {
  return (
    <div className="space-y-12">
      <div>
        <h3 className="mb-6 text-xl font-semibold text-slate-200">
          Frontend
        </h3>
        <SkillGrid skills={skills.frontend} />
      </div>

      <div>
        <h3 className="mb-6 text-xl font-semibold text-slate-200">
          Backend
        </h3>
        <SkillGrid skills={skills.backend} />
      </div>
    </div>
  );
}