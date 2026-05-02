import { useState } from "react";
import { Mail, MapPin, Linkedin, Copy, Check, ArrowUpRight } from "lucide-react";
import { profile } from "../../mock";
import { useToast } from "../../hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast({ title: "Email copied", description: profile.email });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast({ title: "Couldn't copy", description: "Please copy manually: " + profile.email });
    }
  };

  const cards = [
    {
      kind: "letter",
      title: "Send a letter",
      hindi: "\u091a\u093f\u0920\u094d\u0920\u0940",
      sub: "elinaarora9@gmail.com",
      cta: "Open mail",
      href: `mailto:${profile.email}?subject=Hello%20Elina`,
      Icon: Mail,
      tint: "var(--terracotta)",
    },
    {
      kind: "linkedin",
      title: "On LinkedIn",
      hindi: "\u0932\u093f\u0902\u0915\u094d\u0921\u0907\u0928",
      sub: "linkedin.com/in/elina-arora",
      cta: "Visit profile",
      href: profile.linkedin,
      external: true,
      Icon: Linkedin,
      tint: "var(--teal)",
    },
    {
      kind: "find",
      title: "Find me here",
      hindi: "\u092a\u0924\u093e",
      sub: profile.location,
      cta: "On the map",
      href:
        "https://www.google.com/maps/search/?api=1&query=Patiala%2C+Punjab",
      external: true,
      Icon: MapPin,
      tint: "var(--marigold-deep)",
    },
  ];

  return (
    <section id="contact" className="section-pad relative bg-paper-dark/30 border-t border-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="ornament mb-6"><span>Chapter 06 · The Letter</span></div>

        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95]">
              Say <span className="italic font-display text-terracotta">hello</span>.
            </h2>
            <p className="font-cormorant italic text-xl text-ink-soft mt-3 max-w-xl">
              For collaborations, conversations or just a hello जी — take your pick of the post.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-marigold animate-pulse" />
            <span className="font-stamp text-[12px] tracking-widest text-ink-soft">OPEN TO COLLABS</span>
          </div>
        </div>

        {/* Three retro reach-out cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((c, i) => {
            const tilt = ["tilt-l-sm", "tilt-r-sm", "tilt-l-sm"][i];
            const linkProps = c.external
              ? { href: c.href, target: "_blank", rel: "noreferrer" }
              : { href: c.href };
            return (
              <a
                key={c.kind}
                {...linkProps}
                className={`group relative block bg-cream border-2 border-ink p-6 ${tilt}`}
                style={{ boxShadow: "8px 8px 0 var(--ink)", transition: "transform 220ms ease, box-shadow 220ms ease" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translate(-3px, -3px) rotate(0deg)";
                  e.currentTarget.style.boxShadow = "12px 12px 0 var(--ink)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = "8px 8px 0 var(--ink)";
                }}
              >
                {/* Corner stamp */}
                <span
                  className="absolute -top-3 -right-3 stamp"
                  style={{ background: c.tint, color: "var(--cream)", borderColor: c.tint }}
                >
                  N° {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className="w-12 h-12 flex items-center justify-center border-2 border-ink mb-4"
                  style={{ background: c.tint, color: "var(--cream)" }}
                >
                  <c.Icon size={22} />
                </div>

                <div className="font-poster text-2xl text-ink-soft leading-none">{c.hindi}</div>
                <div className="font-display text-3xl text-ink mt-1 leading-tight">{c.title}</div>
                <div className="font-cormorant text-lg text-ink-soft mt-3 break-words">{c.sub}</div>

                <div className="mt-6 thin-rule pt-3 flex items-center justify-between">
                  <span className="font-stamp text-[12px] tracking-widest text-ink">{c.cta}</span>
                  <ArrowUpRight size={18} className="text-ink group-hover:text-terracotta transition-colors" />
                </div>
              </a>
            );
          })}
        </div>

        {/* Copy-email and currently strip */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 border border-ink bg-paper p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="font-stamp text-[12px] tracking-widest text-marigold mb-1">QUICK COPY</div>
              <div className="font-cormorant text-xl text-ink break-all">{profile.email}</div>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-vintage shrink-0"
            >
              {copied ? (<><Check size={16} /> Copied</>) : (<><Copy size={16} /> Copy email</>)}
            </button>
          </div>

          <div className="border border-ink bg-ink text-cream p-6">
            <div className="font-stamp text-[12px] tracking-widest text-marigold mb-2">CURRENTLY</div>
            <p className="font-display text-lg leading-snug">
              Studying CS at TIET. Editing reels, writing words, and prototyping AI for the planet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
