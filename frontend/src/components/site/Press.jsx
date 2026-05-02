import { press, textures } from "../../mock";
import { Quote, Star } from "lucide-react";

export default function Press() {
  return (
    <section
      id="press"
      className="section-pad relative"
      style={{
        backgroundImage: `linear-gradient(rgba(237,224,192,0.92), rgba(237,224,192,0.92)), url(${textures.paisley})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="ornament mb-6"><span>Chapter 04 · The Press</span></div>
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95]">
            What the <span className="italic font-display text-terracotta">papers</span> say.
          </h2>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-marigold" fill="currentColor" />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {press.map((p, i) => {
            const tilt = ["tilt-l-sm", "tilt-r-sm", "tilt-r-sm", "tilt-l-sm"][i % 4];
            return (
              <article
                key={i}
                className={`relative bg-cream border border-ink p-6 ${tilt}`}
                style={{ boxShadow: "6px 6px 0 var(--ink)" }}
              >
                <span className="absolute -top-3 left-4 stamp text-terracotta bg-cream">
                  {p.badge}
                </span>
                <Quote className="text-marigold mb-3" size={22} />
                <p className="font-display italic text-xl text-ink leading-snug">“{p.quote}”</p>
                <div className="mt-5 thin-rule pt-3 font-stamp text-[11px] tracking-wider text-ink-soft">
                  {p.source}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
