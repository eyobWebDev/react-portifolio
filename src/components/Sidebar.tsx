import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import SocialLinks from "./SocialLinks";
import profileImage from "../assets/portifolio.jpg";

const navigation = [
  { label: "ABOUT", id: "about" },
  { label: "TECH STACK", id: "tech-stack" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "PROJECTS", id: "projects" },
  { label: "CONTACT", id: "contact" }
];

export default function Sidebar() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:w-[46%]">
      <div className="flex h-full flex-col justify-between px-7 py-10 sm:px-12 lg:px-10 xl:px-14">

        {/* Profile */}
        <div>
          <img
            src={profileImage}
            alt="Eyob Tilahun"
            className="mb-8 h-40 w-40 rounded-full object-cover sm:h-48 sm:w-48"
          />

          <a href="#about">
            <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
              {portfolio.name}
            </h1>
          </a>

          <h2 className="mt-3 text-xl font-medium text-slate-200 sm:text-2xl">
            {portfolio.role}
          </h2>

          <p className="mt-6 max-w-md text-base leading-relaxed text-slate-400 sm:text-lg">
            {portfolio.headline}
          </p>

          {/* Navigation */}
          <nav className="mt-12 hidden flex-col gap-5 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`sidebar-link group flex w-fit items-center gap-3 text-[11px] font-bold tracking-[0.2em] transition-colors ${
                  active === item.id
                    ? "active text-teal-300"
                    : "text-slate-500"
                }`}
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    active === item.id
                      ? "w-14 bg-teal-300"
                      : "w-8 bg-slate-600 group-hover:w-14 group-hover:bg-teal-300"
                  }`}
                />

                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Social links */}
        <div className="mt-10">
          <a
            href={`mailto:${portfolio.email}`}
            className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-teal-300"
          >
            Get in touch
            <ArrowUpRight size={15} />
          </a>

          <SocialLinks />
        </div>
      </div>
    </header>
  );
}