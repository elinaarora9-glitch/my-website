import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowDown, Sparkles, Mail, Star } from "lucide-react";
import { profile, textures } from "../../mock";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Hero() {
  const [views, setViews] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await axios.post(`${API}/views/increment`);
        if (!cancelled) setViews(res.data.views);
      } catch (e) {
        if (!cancelled) setViews(null);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="home" className="relative grain-layer overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-12 md:pt-16 pb-20 md:pb-24 relative z-[2]">
        {/* Top issue line */}
        <div className="flex items-center justify-between mb-8 font-stamp text-[12px] text-ink-soft">
          <span>{profile.reelNumber}</span>
          <span className="hidden sm:inline">— हैलो जी · HELLO JI —</span>
          <span>VIEWS · {views !== null ? views.toLocaleString() : "—"}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Headline column */}
          <div className="lg:col-span-7 relative z-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="stamp text-terracotta">
                <Sparkles size={12} /> Now Online
              </span>
              <span className="stamp text-teal">Vol. I · 2025</span>
            </div>

            <h1 className="font-poster text-[48px] sm:text-[68px] lg:text-[80px] leading-[1.02] text-ink">
              a woman of
              <br />
              <span className="text-terracotta italic font-display">code</span> <span className="text-ink-soft">&</span>
              <br />
              <span className="text-marigold font-display italic">culture</span>.
            </h1>

            <p className="mt-5 font-poster text-xl text-ink-soft">
              हैलो जी · <span className="font-display italic text-ink">Elina Arora</span>
            </p>

            <p className="mt-6 max-w-xl text-ink-soft leading-relaxed font-cormorant text-xl">
              {profile.subtagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#work" className="btn-vintage">
                See the work <ArrowDown size={16} />
              </a>
              <a href="#contact" className="btn-vintage btn-vintage-outline">
                <Mail size={16} /> Say hello
              </a>
              <div className="flex items-center gap-2 ml-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-marigold" fill="currentColor" />
                ))}
                <span className="font-stamp text-[12px] text-ink-soft">RECENTLY PUBLISHED</span>
              </div>
            </div>
          </div>

          {/* Photo collage column */}
          <div className="lg:col-span-5 relative h-[520px] sm:h-[560px]">
            {/* Marigold backdrop */}
            <div
              className="absolute -top-4 -right-4 w-56 h-56 rounded-full opacity-90 tilt-r"
              style={{
                backgroundImage: `url(${textures.marigold})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "saturate(1.1)",
                boxShadow: "0 10px 40px rgba(181,58,38,0.35)",
              }}
            />
            {/* Sequins behind */}
            <div
              className="absolute bottom-0 -left-4 w-44 h-44 tilt-l"
              style={{
                backgroundImage: `url(${textures.sequins})`,
                backgroundSize: "cover",
                border: "2px solid var(--ink)",
                boxShadow: "6px 6px 0 var(--ink)",
              }}
            />

            {/* Polaroid main */}
            <div className="polaroid absolute top-6 left-1/2 -translate-x-1/2 w-72 sm:w-80 tilt-r-sm">
              <span className="tape" style={{ top: -14, left: "50%", marginLeft: -55 }} />
              <img src={profile.photo} alt="Elina Arora" />
              <div className="absolute bottom-3 left-0 right-0 text-center font-poster text-ink text-lg">
                {profile.nameDevanagari} · 2025
              </div>
            </div>

            {/* Postage stamp */}
            <div className="postage absolute bottom-2 right-4 w-44 tilt-r">
              <div className="border border-ink p-2">
                <div className="font-stamp text-[10px] text-ink-soft">भारत · INDIA</div>
                <div className="font-poster text-2xl text-terracotta">नायिका</div>
                <div className="font-stamp text-[10px] text-ink">POSTAGE · ₹ 25</div>
              </div>
            </div>

            {/* Spinning round badge */}
            <div className="absolute -bottom-4 -left-2 w-28 h-28">
              <svg viewBox="0 0 120 120" className="slow-spin w-full h-full">
                <defs>
                  <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text fontFamily="Bebas Neue" fontSize="12" letterSpacing="4" fill="#2a1d12">
                  <textPath href="#circ">EST 2025 • STUDENT • WRITER • BUILDER • </textPath>
                </text>
                <circle cx="60" cy="60" r="22" fill="#e6a23a" stroke="#2a1d12" strokeWidth="2" />
                <text x="60" y="64" textAnchor="middle" fontFamily="Yatra One" fontSize="16" fill="#2a1d12">E.A</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom rule */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-[2]">
        <div className="double-rule py-3 flex items-center justify-between font-stamp text-[12px] text-ink">
          <span>STUDENT · WRITER · BUILDER · READER</span>
          <span className="hidden md:inline">— SCROLL FOR THE LONGER STORY —</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
