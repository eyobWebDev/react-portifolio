import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionHeading number="01" title="About Me" />

      <div className="space-y-5 text-base leading-8 text-slate-400 sm:text-lg">
        {portfolio.intro.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}