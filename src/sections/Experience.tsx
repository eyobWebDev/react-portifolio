import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";
import ExperienceCard from "../components/ExperienceCard";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <SectionHeading number="03" title="Experience" />

      <p className="mb-6 text-base leading-relaxed text-slate-400 sm:text-lg">
        My development journey so far, including the projects
        and practical experience that continue to shape my skills.
      </p>

      <div>
        {portfolio.experience.map((item) => (
          <ExperienceCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}