import { profile, navLinks } from "../../mock";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="font-poster text-4xl">Elina <span className="italic font-display text-marigold">Arora</span></div>
            <p className="font-cormorant italic text-lg text-cream/80 mt-2">{profile.tagline}</p>
            <div className="font-stamp text-[11px] tracking-widest text-cream/60 mt-4">{profile.pressDate}</div>
          </div>

          <div>
            <div className="font-stamp text-[12px] tracking-widest text-marigold mb-3">SECTIONS</div>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-cormorant text-lg text-cream/85 hover:text-marigold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-stamp text-[12px] tracking-widest text-marigold mb-3">CORRESPONDENCE</div>
            <ul className="space-y-2 font-cormorant text-lg text-cream/85">
              <li><a href={`mailto:${profile.email}`} className="hover:text-marigold transition-colors">{profile.email}</a></li>
              <li>{profile.phone}</li>
              <li>{profile.location}</li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-marigold transition-colors">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/20 flex items-center justify-between flex-wrap gap-4">
          <div className="font-stamp text-[11px] tracking-widest text-cream/60">
            © {new Date().getFullYear()} ELINA ARORA · ALL ACTS RESERVED
          </div>
          <div className="font-cormorant italic text-cream/70 inline-flex items-center gap-2">
            Made with <Heart size={14} className="text-terracotta" fill="currentColor" /> chai, code & a little glitter.
          </div>
        </div>
      </div>
    </footer>
  );
}
