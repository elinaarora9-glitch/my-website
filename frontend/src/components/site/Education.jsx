import { education } from "../../mock";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section className="section-pad relative">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="ornament mb-6"><span>Chapter 05 · The Origin Story</span></div>
        <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95] mb-12">
          Stamps in the <span className="italic font-display text-terracotta">passport</span>.
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((e, i) => (
            <div
              key={e.school}
              className={`postage relative ${i % 2 === 0 ? "tilt-l-sm" : "tilt-r-sm"}`}
            >
              <div className="border-2 border-dashed border-ink p-6 bg-cream">
                <div className="flex items-center justify-between mb-4">
                  <span className="stamp-circle stamp text-terracotta border-terracotta">
                    <Award size={12} /> {e.stamp}
                  </span>
                  <span className="font-stamp text-[12px] text-ink-soft">{e.period}</span>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="text-teal mt-1 shrink-0" size={22} />
                  <div>
                    <h3 className="font-display text-2xl text-ink leading-tight">{e.school}</h3>
                    <p className="font-stamp text-[12px] text-marigold tracking-widest mt-1">{e.degree}</p>
                    <p className="font-cormorant italic text-lg text-ink-soft mt-3">{e.note}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
