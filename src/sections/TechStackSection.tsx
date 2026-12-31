import SectionHeading from "../components/SectionHeading";
import TechStack from "../components/TechStack";
import { portfolio } from "../data/portfolio";

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="scroll-mt-24">
      <SectionHeading number="02" title="Tech Stack" />
      <p className="mb-8 text-base leading-relaxed text-slate-400 sm:text-lg">
        The tools and technologies I use to build applications,
        solve problems, and bring ideas to life.
      </p>
      <TechStack skills={portfolio.skills} />
    </section>
  );
}