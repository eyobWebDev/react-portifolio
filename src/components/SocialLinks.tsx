import { Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaXTwitter
} from "react-icons/fa6";

import { portfolio } from "../data/portfolio";

const links = [
  {
    icon: FaGithub,
    href: portfolio.social.github,
    label: "GitHub"
  },
  {
    icon: FaXTwitter,
    href: portfolio.social.twitter,
    label: "X"
  },
  {
    icon: FaLinkedin,
    href: portfolio.social.linkedin,
    label: "LinkedIn"
  },
  {
    icon: Mail,
    href: `mailto:${portfolio.email}`,
    label: "Email"
  }
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-7">
      {links.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target={label === "Email" ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          className="text-slate-400 transition-all duration-200 hover:-translate-y-1 hover:text-teal-300"
        >
          <Icon size={27} strokeWidth={1.8} />
        </a>
      ))}
    </div>
  );
}