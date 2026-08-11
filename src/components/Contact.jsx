import { motion } from "motion/react";
import { ArrowUpRight, ArrowUp, Mail, Download } from "lucide-react";
import { contact, profile } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Endpoint } from "./SystemField";
import Reveal from "./Reveal";
import { EASE_OUT } from "../lib/motion";

const LINK_ICONS = {
  mail: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 border-t border-line">
      {/* convergence grid, kept faint */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.035]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <motion.div
          className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mute"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <span className="text-accent">{contact.index}</span>
          <span aria-hidden="true">/</span>
          <span>contact</span>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <motion.h2
              className="text-[clamp(2.4rem,7vw,4.8rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-ink"
              initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
              whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
            >
              Let&apos;s build
              <br />
              something <span className="text-accent">useful.</span>
            </motion.h2>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-mute">{contact.intro}</p>
            </Reveal>

            <div className="mt-12 max-w-xl">
              {contact.links.map((link, i) => {
                const Icon = LINK_ICONS[link.icon];
                return (
                  <Reveal key={link.label} delay={0.25 + i * 0.08}>
                    <a
                      href={link.href}
                      target={link.icon === "mail" ? undefined : "_blank"}
                      rel={link.icon === "mail" ? undefined : "noreferrer"}
                      className="group flex items-center gap-4 border-b border-line py-5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line-2 text-mute transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
                          {link.label}
                        </span>
                        <span className="link-underline truncate text-[15px] font-medium text-ink">
                          {link.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="ml-auto h-4 w-4 shrink-0 text-mute opacity-0 transition-[opacity,transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.55}>
              <a
                href={profile.resume}
                download
                className="group mt-10 inline-flex items-center gap-2 border border-ink px-6 py-3.5 text-[13px] font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
              >
                <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                Download Resume
              </a>
            </Reveal>
          </div>

          {/* endpoint — the system converges here */}
          <div className="relative hidden lg:col-span-4 lg:block">
            <div className="sticky top-32 flex flex-col items-center gap-6">
              <Endpoint className="h-40 w-24" />
              <p className="max-w-[220px] text-center font-mono text-[11px] uppercase tracking-[0.2em] leading-relaxed text-mute">
                end of route
                <br />
                <span className="text-accent">connection established</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* footer */}
      <footer className="relative border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            © 2026 {profile.name}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            designed &amp; built with react · vite · intent
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 border border-line-2 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
          >
            top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </section>
  );
}
