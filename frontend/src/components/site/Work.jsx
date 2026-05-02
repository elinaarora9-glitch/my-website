import { useState } from "react";
import { projects, textures } from "../../mock";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";

const accentMap = {
  teal: { bg: "var(--teal)", text: "#fff" },
  marigold: { bg: "var(--marigold)", text: "var(--ink)" },
  crimson: { bg: "var(--terracotta)", text: "#fff" },
  indigo: { bg: "var(--indigo)", text: "#fff" },
};

function ProjectCard({ p, idx }) {
  const [open, setOpen] = useState(false);
  const accent = accentMap[p.accent] || accentMap.crimson;
  const tilt = idx % 2 === 0 ? "tilt-l-sm" : "tilt-r-sm";
  return (
    <article className={`poster-card ${tilt} relative`}>
      <span className="corner-stamp">{p.poster}</span>

      {/* Poster header strip */}
      <div
        className="px-5 py-4 flex items-center justify-between border-b-2 border-ink"
        style={{ background: accent.bg, color: accent.text }}
      >
        <span className="font-stamp text-[12px] tracking-widest">{p.role.toUpperCase()}</span>
        <span className="font-stamp text-[12px] tracking-widest flex items-center gap-1">
          <Calendar size={12} /> {p.year}
        </span>
      </div>

      {/* Body */}
      <div
        className="p-6 md:p-7 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(243,231,204,0.92), rgba(243,231,204,0.92)), url(${textures.newspaper})`,
          backgroundSize: "cover",
        }}
      >
        <div className="font-poster text-2xl text-ink-soft">{p.titleHindi}</div>
        <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight mt-1">
          {p.title}
        </h3>
        <p className="font-cormorant italic text-xl text-terracotta mt-2">“{p.tagline}”</p>

        <p
          className={`text-ink-soft mt-4 text-[15px] leading-relaxed font-serif-body transition-all ${
            open ? "" : "line-clamp-3"
          }`}
        >
          {p.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1 font-stamp text-[11px] tracking-wider border border-ink px-2 py-1 bg-cream text-ink"
            >
              <Tag size={10} /> {t}
            </span>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-5 inline-flex items-center gap-2 font-stamp text-[12px] tracking-wider text-terracotta hover:text-ink transition-colors"
        >
          {open ? "Read less" : "Read the full review"} <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section-pad relative bg-paper-dark/40 border-y border-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <div className="ornament mb-4"><span>Chapter 02 · The Work</span></div>
            <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95]">
              Selected <span className="italic font-display text-terracotta">work</span>.
            </h2>
            <p className="font-cormorant italic text-xl text-ink-soft mt-3 max-w-xl">
              A handful of projects across community, climate-tech and campus craft — quietly, carefully built.
            </p>
          </div>
          <span className="stamp text-teal">SEVEN PIECES</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
