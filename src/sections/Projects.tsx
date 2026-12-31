import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { portfolio } from "../data/portfolio";
import taskFlowImage from "../assets/task-flow.png";
import chatImage from "../assets/chat-me.png";
import kanbanImage from "../assets/mini-kanban.png";
import { ArrowUpRight } from "lucide-react";

const projectImages = [
  taskFlowImage,
  chatImage,
  kanbanImage
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeading number="04" title="Featured Projects" />

      <p className="mb-4 text-base leading-relaxed text-slate-400 sm:text-lg">
        A selection of applications I've designed and developed,
        exploring different aspects of full-stack development.
      </p>

      <div>
        {portfolio.projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={{
              ...project,
              image: projectImages[index]
            }}
          />
        ))}
      </div>

      <a
        href="https://github.com/eyobWebDev"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-slate-300 transition-colors hover:text-teal-300"
      >
        Explore more on GitHub
        <ArrowUpRight />
      </a>
    </section>
  );
}
