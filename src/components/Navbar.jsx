import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import { EASE_OUT } from "../lib/motion";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  const key = ids.join("|");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const active = useActiveSection(LINKS.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const compact = scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        compact
          ? "border-b border-line bg-paper/90 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[padding] duration-300 lg:px-8 ${
          compact ? "py-3" : "py-5"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Back to top — Nayan Raj"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-ink font-mono text-[13px] font-semibold text-ink transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
            {profile.logo}
          </span>
          <span
            className={`hidden font-mono text-[11px] uppercase tracking-[0.22em] text-mute transition-opacity duration-300 sm:block ${
              compact ? "opacity-70" : "opacity-100"
            }`}
          >
            nayan.raj
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`link-underline group flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-200 ${
                active === link.id ? "text-ink" : "text-mute hover:text-ink"
              }`}
            >
              <span
                className={`h-1 w-1 rounded-full transition-colors duration-200 ${
                  active === link.id ? "bg-accent" : "bg-transparent group-hover:bg-line-2"
                }`}
                aria-hidden="true"
              />
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="group flex items-center gap-1 border border-line-2 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center border border-line-2 text-ink transition-colors hover:border-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="overflow-hidden border-b border-line bg-paper md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT, delay: i * 0.05 }}
                  className={`flex items-center justify-between border-b border-line py-3 text-sm font-medium ${
                    active === link.id ? "text-ink" : "text-mute"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                    {link.label}
                  </span>
                  <span className={`h-1.5 w-1.5 rounded-full ${active === link.id ? "bg-accent" : "bg-transparent"}`} />
                </motion.a>
              ))}
              <a
                href={profile.resume}
                download
                className="mt-3 flex items-center justify-center gap-2 border border-ink px-3.5 py-3 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                Download Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
