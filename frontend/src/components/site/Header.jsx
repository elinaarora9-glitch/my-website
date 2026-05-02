import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "../../mock";
import ResumeDialog from "./ResumeDialog";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-ink bg-cream/95 backdrop-blur-sm transition-shadow ${
        scrolled ? "shadow-[0_2px_0_var(--ink)]" : ""
      }`}
    >
      {/* Masthead row */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="sun-stamp" style={{ width: 56, height: 56, fontSize: 11 }}>
            <span>EST<br />2025</span>
          </div>
          <div className="leading-none">
            <div className="font-stamp text-[11px] text-ink-soft">{profile.pressDate}</div>
            <a href="#home" className="font-poster text-3xl md:text-4xl text-ink tracking-tight">
              Elina <span className="text-terracotta italic font-display">Arora</span>
            </a>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-stamp text-[13px] text-ink hover:text-terracotta transition-colors"
            >
              {l.label}
            </a>
          ))}
          <ResumeDialog>
            <button className="btn-vintage">
              Résumé <ArrowUpRight size={16} />
            </button>
          </ResumeDialog>
        </nav>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink bg-paper px-5 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-stamp text-sm text-ink"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <ResumeDialog>
            <button className="btn-vintage w-fit">Résumé <ArrowUpRight size={16} /></button>
          </ResumeDialog>
        </div>
      )}
    </header>
  );
}
