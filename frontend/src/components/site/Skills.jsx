import { useMemo, useState } from "react";
import { skills, skillCategories } from "../../mock";
import { Sparkles } from "lucide-react";

export default function Skills() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(
    () => (active === "All" ? skills : skills.filter((s) => s.category === active)),
    [active]
  );

  return (
    <section id="skills" className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="ornament mb-6"><span>Chapter 03 · The Talents</span></div>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95]">
            What she <span className="italic font-display text-terracotta">brings</span><br />
            to the set.
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            {skillCategories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`skill-chip text-[12px] ${active === c ? "active" : ""}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {filtered.map((s) => (
            <span key={s.name} className="skill-chip text-[13px]">
              <Sparkles size={12} className="text-marigold" /> {s.name}
              <span className="text-ink-soft text-[10px] ml-1">/ {s.category}</span>
            </span>
          ))}
        </div>

        {/* Decorative film strip */}
        <div className="mt-14 border border-ink bg-ink overflow-hidden">
          <div className="flex gap-1 p-1">
            {[...Array(18)].map((_, i) => (
              <div
                key={i}
                className="h-12 flex-1 border border-ink bg-paper"
                style={{ minWidth: 38 }}
              />
            ))}
          </div>
          <div className="px-4 py-2 text-cream font-stamp text-[11px] tracking-[0.25em] flex items-center justify-between">
            <span>REEL N° 09 · ELINA-VERSE</span>
            <span>RUN TIME · ∞</span>
          </div>
        </div>
      </div>
    </section>
  );
}
