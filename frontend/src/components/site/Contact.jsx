import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react";
import { profile } from "../../mock";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useToast } from "../../hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ title: "अरे जी — fill all the fields", description: "Even heroines need a name, an email and a story." });
      return;
    }
    setSending(true);
    // Mock submission — stored in localStorage to be backend-ready
    const stored = JSON.parse(localStorage.getItem("elina_messages") || "[]");
    stored.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem("elina_messages", JSON.stringify(stored));
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", message: "" });
      toast({
        title: "Letter posted, " + (form.name.split(" ")[0] || "friend") + "!",
        description: "Your message has been filed. कुछ दिनों में जवाब आएगा.",
      });
    }, 700);
  };

  return (
    <section id="contact" className="section-pad relative bg-paper-dark/30 border-t border-ink">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="ornament mb-6"><span>Chapter 06 · The Letter</span></div>
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Letter form (postcard) */}
          <div className="lg:col-span-7">
            <h2 className="font-poster text-5xl md:text-6xl text-ink leading-[0.95] mb-2">
              Send a <span className="italic font-display text-terracotta">postcard</span>.
            </h2>
            <p className="font-cormorant italic text-xl text-ink-soft mb-8">
              For collaborations, conversations or just a hello जी.
            </p>

            <form
              onSubmit={onSubmit}
              className="relative bg-cream border-2 border-ink p-6 md:p-8"
              style={{ boxShadow: "10px 10px 0 var(--ink)" }}
            >
              {/* Postage badge */}
              <div className="absolute -top-5 -right-5 sun-stamp" style={{ width: 80, height: 80, fontSize: 11 }}>
                <span>POST<br/>HASTE</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="font-stamp text-[11px] tracking-wider text-ink-soft">FROM · NAME</span>
                  <Input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your good name"
                    className="mt-1 border-ink bg-paper rounded-none font-cormorant text-lg"
                  />
                </label>
                <label className="block">
                  <span className="font-stamp text-[11px] tracking-wider text-ink-soft">RETURN · EMAIL</span>
                  <Input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@somewhere.in"
                    className="mt-1 border-ink bg-paper rounded-none font-cormorant text-lg"
                  />
                </label>
              </div>
              <label className="block mt-5">
                <span className="font-stamp text-[11px] tracking-wider text-ink-soft">THE MESSAGE</span>
                <Textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={6}
                  placeholder="Tell me what you're building, dreaming, or watching…"
                  className="mt-1 border-ink bg-paper rounded-none font-cormorant text-lg"
                />
              </label>

              <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
                <div className="font-stamp text-[11px] text-ink-soft">₹ 25 · भारत · INDIA POST</div>
                <button type="submit" disabled={sending} className="btn-vintage">
                  {sending ? "Posting…" : "Post the letter"} <Send size={16} />
                </button>
              </div>
            </form>
          </div>

          {/* Side info */}
          <div className="lg:col-span-5">
            <div className="border border-ink bg-paper p-6">
              <div className="font-stamp text-[12px] tracking-widest text-terracotta mb-3">REACH HER AT</div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-teal" />
                  <a href={`mailto:${profile.email}`} className="font-cormorant text-lg text-ink hover:text-terracotta transition-colors">{profile.email}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-teal" />
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="font-cormorant text-lg text-ink hover:text-terracotta transition-colors">{profile.phone}</a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-teal" />
                  <span className="font-cormorant text-lg text-ink">{profile.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Linkedin size={18} className="text-teal" />
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="font-cormorant text-lg text-ink hover:text-terracotta transition-colors">linkedin.com/in/elina-arora</a>
                </li>
              </ul>
            </div>

            <div className="mt-6 border border-ink bg-ink text-cream p-6">
              <div className="font-stamp text-[12px] tracking-widest text-marigold mb-2">CURRENTLY</div>
              <p className="font-display text-xl leading-snug">
                Studying CS at TIET. Editing reels, writing words, and prototyping AI for the planet.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-marigold animate-pulse"></span>
                <span className="font-stamp text-[11px] tracking-widest">OPEN TO COLLABS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
