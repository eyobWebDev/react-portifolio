import { motion } from "framer-motion";
import Sidebar from "./components/Sidebar";
import About from "./sections/About";
import TechStackSection from "./sections/TechStackSection";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Writing from "./sections/Writing";
import { portfolio } from "./data/portfolio";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a192f]">
      <Sidebar />

      <main className="px-7 pb-20 pt-12 sm:px-12 lg:ml-[46%] lg:px-12 lg:pt-20 xl:px-20">
        <div className="mx-auto max-w-3xl">
          {/* Mobile navigation */}
          <nav className="mb-16 flex flex-wrap gap-x-6 gap-y-3 lg:hidden">
            {[
              ["About", "about"],
              ["Tech Stack", "tech-stack"],
              ["Experience", "experience"],
              ["Projects", "projects"],
              ["Writing", "writing"]
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm font-bold tracking-wider text-slate-400 transition-colors hover:text-teal-300"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="space-y-28 sm:space-y-36">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <About />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <TechStackSection />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <Experience />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <Projects />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <Writing />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <Writing />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
              <Contact />
            </motion.div>
          </div>

          <footer
            id="contact"
            className="mt-32 border-t border-slate-700/30 pt-8"
          >
            <p className="text-sm leading-7 text-slate-500">
              Designed and built by{" "}
              <span className="text-slate-300">{portfolio.name}</span>.
            </p>

            <a
              href={`mailto:${portfolio.email}`}
              className="mt-3 inline-block text-base font-medium text-teal-300 hover:text-teal-200"
            >
              Let's build something together.
            </a>

            <p className="mt-8 font-mono text-xs text-slate-600">
              © {new Date().getFullYear()} {portfolio.name}
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}