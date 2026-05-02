import { tickerWords } from "../../mock";
import { Star } from "lucide-react";

export default function Marquee() {
  const items = [...tickerWords, ...tickerWords];
  return (
    <div className="bg-ink text-cream border-b border-ink overflow-hidden">
      <div className="ticker-track py-3 font-stamp text-[13px] tracking-[0.22em]">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-6">
            <Star size={12} className="text-marigold" fill="currentColor" />
            <span>{w}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
