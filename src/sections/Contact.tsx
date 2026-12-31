
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const body = `Hi Eyob,

${message}

From: ${name}
Email: ${email}`;

    const mailto = `mailto:${portfolio.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  const inputStyles =
    "w-full rounded-lg border border-slate-600/40 bg-[#142d40] px-5 py-4 text-base text-slate-200 outline-none placeholder:text-slate-500 transition-all focus:border-teal-400/70 focus:ring-2 focus:ring-teal-400/10";

  return (
    <section id="contact" className="scroll-mt-24">
      <span className="section-label text-sm font-bold tracking-[0.2em]">
        GET IN TOUCH
      </span>

      <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-200 sm:text-4xl lg:text-5xl">
        Let's talk about your project.
      </h2>

      <p className="mt-6 max-w-3xl text-base leading-8 text-slate-400 sm:text-xl">
        Have an idea, a project, or an opportunity you'd like to discuss?
        Send me a message and I'll get back to you.
      </p>

      <form onSubmit={handleSubmit} className="mt-12 space-y-7">
        <div className="grid gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-3 block text-base font-semibold text-slate-300"
            >
              Your Name
            </label>

            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-3 block text-base font-semibold text-slate-300"
            >
              Email Address
            </label>

            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputStyles}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-3 block text-base font-semibold text-slate-300"
          >
            Subject
          </label>

          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What would you like to discuss?"
            className={inputStyles}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-3 block text-base font-semibold text-slate-300"
          >
            Message
          </label>

          <textarea
            id="contact-message"
            required
            rows={7}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me a little about your project..."
            className={`${inputStyles} min-h-52 resize-y`}
          />
        </div>

        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-3 rounded-lg bg-emerald-500 px-8 py-4 text-base font-semibold text-[#082032] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10"
        >
          Send Message
          <Send
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </form>

      <div className="mt-12 border-t border-slate-700/30 pt-7">
        <a
          href={`mailto:${portfolio.email}`}
          className="inline-flex items-center gap-2 text-base text-slate-400 transition-colors hover:text-teal-300"
        >
          Or email me directly
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
