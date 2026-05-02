import { profile, stats, textures } from "../../mock";
import { Quote } from "lucide-react";
import { HindiWisp } from "./Ornaments";

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      {/* Decorative Hindi watermark */}
      <HindiWisp text="कहानी" className="absolute top-32 -left-10 text-[14rem] leading-none hidden lg:block z-0" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-[2]">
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
              The <span className="italic font-display text-terracotta">long</span> version,
              <br /> for the curious.
            </h2>

            <div className="thin-rule mt-8 mb-6" />

            <div className="grid sm:grid-cols-2 gap-8">
              <p className="text-ink-soft text-[15.5px] leading-[1.8] dropcap font-cormorant text-lg">
                Hello जी. I'm Elina — a Computer Science student at Thapar Institute of Engineering & Technology, quietly fascinated by the space where engineering meets storytelling. On most days you'll find me somewhere between a Python notebook and a notes app full of half-written sentences, trying to make sense of things that feel too big to hold in one hand.
              </p>
              <p className="text-ink-soft text-[15.5px] leading-[1.8] font-cormorant text-lg">
                My work lives at a small crossroads — sustainable technology, the craft of a good sentence, and the slow, careful work of building communities online. I have written a published book, prototyped an AI tool for the climate crisis, and along the way learnt that rigour and imagination are not really opposites. They are kind of the same thing, wearing different clothes.
                <br /><br />
                I am still learning, always. This portfolio is a quiet record of that.
              </p>
            </div>

            {/* Pull quote */}
            <div
              className="mt-10 relative border-l-4 border-terracotta pl-6 py-5 pr-5 bg-paper"
            >
              <Quote className="text-terracotta mb-2" size={20} />
              <p className="font-display italic text-2xl md:text-3xl text-ink leading-snug">
                “I write code the way I write prose — slowly, and with a lot of rewriting.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
