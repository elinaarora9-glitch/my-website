import { profile, stats, textures } from "../../mock";
import { Quote } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="ornament mb-12">
          <span>Chapter 01 · The Bio</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Editorial portrait */}
          <div className="lg:col-span-5 relative">
            <div
              className="relative border-2 border-ink p-3 bg-paper tilt-l-sm"
              style={{ boxShadow: "10px 10px 0 var(--ink)" }}
            >
              <img
                src={profile.photo}
                alt="Elina portrait"
                className="w-full h-[440px] object-cover"
                style={{ filter: "contrast(1.05) saturate(0.95) sepia(0.22)" }}
              />
              <div className="absolute -top-4 -right-4 sun-stamp" style={{ width: 86, height: 86, fontSize: 12 }}>
                <span>THE<br/>HEROINE</span>
              </div>
            </div>

            {/* Stat strip */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              {stats.map((s) => (
                <div key={s.label} className="border border-ink bg-cream p-4">
                  <div className="font-poster text-3xl text-terracotta">{s.value}</div>
                  <div className="font-stamp text-[11px] text-ink-soft mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Newspaper-column copy */}
          <div className="lg:col-span-7">
            <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95]">
              Behind the <span className="italic font-display text-terracotta">Bindi</span>,
              <br /> a builder.
            </h2>

            <div className="thin-rule mt-8 mb-6" />

            <div className="grid sm:grid-cols-2 gap-8">
              <p className="text-ink-soft text-[15.5px] leading-[1.8] dropcap font-cormorant text-lg">
                Hello जी. I'm Elina — a Computer Science engineer-in-the-making at TIET who lives at the intersection of logic and imagination. By day, I write Python and bend GPT models toward sustainability. By the same day (and most nights), I'm editing reels, writing copy that means something, and engineering the kind of brand strategy that turns quiet feeds into 800K dashboards.
              </p>
              <p className="text-ink-soft text-[15.5px] leading-[1.8] font-cormorant text-lg">
                I've cracked cryptic hunts (hi, Codesprint 6.0), helped run hackathons with 2,000+ hackers, and anchored stages at three-day campus festivals. I am a published author. I believe a sharp brand and a sharp algorithm are made of the same stuff: rhythm, intent and a little bit of glitter.
                <br /><br />
                The world doesn't need another quiet portfolio. It needs a heroine on the marquee.
              </p>
            </div>

            {/* Pull quote */}
            <div
              className="mt-10 relative border-l-4 border-terracotta pl-6 py-5 pr-5 bg-paper"
            >
              <Quote className="text-terracotta mb-2" size={20} />
              <p className="font-display italic text-2xl md:text-3xl text-ink leading-snug">
                “The future is feminine, the aesthetic is retro, and the code, जी — the code is mine.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
