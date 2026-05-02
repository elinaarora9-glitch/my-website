import { Star } from "lucide-react";

/* Decorative chapter divider \u2014 a vintage printer's ornament band */
export function ChapterDivider({ label, hindi }) {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-10">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-ink/40" />
        <div className="flex items-center gap-3 text-ink-soft">
          <Star size={10} className="text-terracotta" fill="currentColor" />
          <Star size={14} className="text-marigold" fill="currentColor" />
          <Star size={10} className="text-terracotta" fill="currentColor" />
        </div>
        <div className="font-stamp text-[11px] tracking-[0.4em] text-ink-soft">
          {label}
          {hindi && <span className="font-poster text-base text-terracotta ml-3 tracking-normal">{hindi}</span>}
        </div>
        <div className="flex items-center gap-3 text-ink-soft">
          <Star size={10} className="text-terracotta" fill="currentColor" />
          <Star size={14} className="text-marigold" fill="currentColor" />
          <Star size={10} className="text-terracotta" fill="currentColor" />
        </div>
        <div className="flex-1 h-px bg-ink/40" />
      </div>
    </div>
  );
}

/* Stamp cluster \u2014 vintage stacked paper stamps used as an aside */
export function StampCluster() {
  return (
    <div className="relative w-40 h-40 pointer-events-none select-none">
      <div className="absolute top-0 left-0 bg-cream border border-ink px-3 py-2 tilt-l-sm" style={{ boxShadow: "3px 3px 0 var(--ink)" }}>
        <div className="font-stamp text-[10px] tracking-widest text-terracotta">BOMBAY TALKIES</div>
        <div className="font-poster text-lg text-ink leading-none mt-1">1962 \u00b7 \u0938\u094d\u091f\u0942\u0921\u093f\u092f\u094b</div>
      </div>
      <div className="absolute top-12 left-6 bg-marigold border border-ink px-3 py-2 tilt-r-sm" style={{ boxShadow: "3px 3px 0 var(--ink)" }}>
        <div className="font-stamp text-[10px] tracking-widest text-ink">HORN PLEASE</div>
        <div className="font-poster text-base text-ink leading-none mt-1">\u2014 \u091c\u0940</div>
      </div>
      <div className="absolute top-24 left-0 bg-teal text-cream border border-ink px-3 py-2 tilt-l-sm" style={{ boxShadow: "3px 3px 0 var(--ink)" }}>
        <div className="font-stamp text-[10px] tracking-widest text-marigold">INDIAN RAILWAYS</div>
        <div className="font-poster text-base leading-none mt-1">\u0926\u093f\u0932\u094d\u0932\u0940 \u2192 \u092a\u091f\u093f\u092f\u093e\u0932\u093e</div>
      </div>
    </div>
  );
}

/* Small decorative Devanagari wordmark wisps used as background overlays */
export function HindiWisp({ text = "\u0928\u093e\u092f\u093f\u0915\u093e", className = "" }) {
  return (
    <div
      className={`pointer-events-none select-none font-poster tracking-tighter ${className}`}
      style={{ color: "rgba(42,29,18,0.035)", zIndex: 0 }}
      aria-hidden
    >
      {text}
    </div>
  );
}

/* Marigold Garland \u2014 a horizontal strip mimicking a torai garland */
export function MarigoldGarland() {
  return (
    <div className="relative h-10 w-full overflow-hidden bg-cream border-y border-ink">
      <div className="absolute inset-0 flex items-center gap-4 px-2">
        {[...Array(48)].map((_, i) => (
          <span key={i} className="block w-6 h-6 rounded-full shrink-0"
            style={{
              background: i % 3 === 0
                ? "radial-gradient(circle, #f4b94e 0%, #c2812b 60%, #8a2a1c 100%)"
                : i % 3 === 1
                ? "radial-gradient(circle, #f0a23a 0%, #b53a26 70%)"
                : "radial-gradient(circle, #ffce6a 0%, #e6a23a 60%, #6b6b2f 100%)",
              boxShadow: "inset -2px -2px 4px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.2)",
            }}
          />
        ))}
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-ink" />
    </div>
  );
}

/* Stamp Strip Banner \u2014 a tiled vintage matchbox-style banner */
export function MatchboxBanner() {
  const labels = [
    { t: "BOMBAY TALKIES", c: "var(--terracotta)" },
    { t: "\u0939\u0949\u0930\u094d\u0928 \u092a\u094d\u0932\u0940\u091c", c: "var(--marigold)" },
    { t: "ECHO \u00b7 1962", c: "var(--teal)" },
    { t: "\u0915\u093e\u0935\u094d\u092f \u00b7 KAVYA", c: "var(--indigo)" },
    { t: "MADE IN INDIA", c: "var(--terracotta)" },
    { t: "\u091a\u093e\u092f\u00b7CHAI", c: "var(--marigold)" },
  ];
  return (
    <div className="border-y border-ink bg-paper overflow-hidden">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 py-3 px-4">
        {labels.map((l, i) => (
          <span
            key={i}
            className="font-stamp text-[13px] tracking-[0.28em]"
            style={{ color: l.c }}
          >
            ✦ {l.t}
          </span>
        ))}
      </div>
    </div>
  );
}
