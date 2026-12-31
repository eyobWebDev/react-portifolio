import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Writing() {
  return (
    <section id="writing" className="scroll-mt-24">
      <SectionHeading number="05" title="Writing & Thoughts" />

      {portfolio.writing.length === 0 ? (
        <p className="text-base leading-8 text-slate-400 sm:text-lg">
          I don't have any published articles here yet. This
          space will eventually feature notes, lessons learned,
          and thoughts about software development.
        </p>
      ) : (
        <div className="space-y-6">
          {portfolio.writing.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="group block border-b border-slate-700/30 py-5"
            >
              <h3 className="flex items-center gap-2 text-xl font-semibold text-slate-200 group-hover:text-teal-300">
                {item.title}
                <ArrowUpRight size={18} />
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-400">
                {item.description}
              </p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}