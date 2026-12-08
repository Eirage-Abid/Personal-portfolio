import { contactInfo, navLinks } from "../constants";
import { MailIcon, LinkedInIcon, GitHubIcon, ArrowIcon } from "../components/Icons";

// Only show socials that have a value in contactInfo
const socials = [
  contactInfo.github && { label: "GitHub", href: contactInfo.github, icon: <GitHubIcon /> },
  contactInfo.linkedin && { label: "LinkedIn", href: contactInfo.linkedin, icon: <LinkedInIcon /> },
  contactInfo.email && { label: "Email", href: `mailto:${contactInfo.email}`, icon: <MailIcon /> },
].filter(Boolean);

const footerLinks = [...navLinks, { name: "Contact", link: "#contact" }];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 overflow-hidden rounded-t-[2.5rem] bg-linear-to-br from-black-100 via-[#111827] to-[#0c2236] px-5 text-white md:mt-24 md:px-10">
      {/* Soft blue glows over the gradient, matching the contact card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-[radial-gradient(circle,#62e0ff_0%,#52aeff_35%,transparent_70%)] opacity-15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-20 size-80 rounded-full bg-[radial-gradient(circle,#52aeff_0%,transparent_70%)] opacity-10 blur-3xl"
      />

      <div className="site-container relative z-10">
        {/* ---------- Main row: brand | links | socials ---------- */}
        <div className="flex flex-col items-center gap-6 py-10 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <a href="#hero" className="text-2xl font-bold tracking-tight">
              Eirage Abid
            </a>
            <p className="mt-1 text-sm text-white-50/70">
              Building web and mobile apps that real people enjoy using.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              {footerLinks.map(({ name, link }) => (
                <li key={name}>
                  <a href={link} className="text-white-50 transition-colors duration-300 hover:text-[#62e0ff]">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <ul className="flex gap-3">
              {socials.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors duration-300 hover:border-[#52aeff]/60 hover:text-[#62e0ff]">
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ---------- Bottom bar ---------- */}
        <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-white/10 py-5 text-sm text-white-50/60 md:flex-row">
          <p>&copy; {year} Eirage Abid. All rights reserved.</p>
          <a href="#hero" className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-white">
            Back to top
            <span className="-rotate-90 transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
