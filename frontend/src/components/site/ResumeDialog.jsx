import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { profile, projects, education, skills } from "../../mock";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

export default function ResumeDialog({ children }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl bg-cream border-2 border-ink rounded-none p-0 max-h-[85vh] overflow-y-auto">
        <DialogHeader className="px-8 pt-8 pb-4 border-b-2 border-ink bg-paper">
          <DialogTitle className="font-poster text-3xl text-ink">
            {profile.name} <span className="italic font-display text-terracotta">· Résumé</span>
          </DialogTitle>
          <p className="font-cormorant italic text-ink-soft">Computer Science Student · Builder · Editor</p>
        </DialogHeader>

        <div className="px-8 py-6 grid md:grid-cols-2 gap-x-8 gap-y-6 font-cormorant text-lg">
          <div>
            <div className="font-stamp text-[11px] tracking-widest text-marigold mb-2">CONTACT</div>
            <ul className="space-y-1 text-ink">
              <li className="flex items-center gap-2"><Mail size={14} className="text-teal" />{profile.email}</li>
              <li className="flex items-center gap-2"><Phone size={14} className="text-teal" />{profile.phone}</li>
              <li className="flex items-center gap-2"><Linkedin size={14} className="text-teal" />linkedin.com/in/elina-arora</li>
              <li className="flex items-center gap-2"><MapPin size={14} className="text-teal" />{profile.location}</li>
            </ul>
          </div>

          <div>
            <div className="font-stamp text-[11px] tracking-widest text-marigold mb-2">EDUCATION</div>
            <ul className="space-y-3 text-ink">
              {education.map((e) => (
                <li key={e.school}>
                  <div className="font-display text-lg leading-tight">{e.school}</div>
                  <div className="font-stamp text-[11px] tracking-wider text-ink-soft">{e.degree} · {e.period}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-stamp text-[11px] tracking-widest text-marigold mb-2">EXPERIENCE</div>
            <ul className="space-y-4 text-ink">
              {projects.map((p) => (
                <li key={p.id} className="border-l-2 border-terracotta pl-4">
                  <div className="font-display text-lg leading-tight">{p.title} — <span className="italic">{p.role}</span></div>
                  <div className="font-stamp text-[11px] tracking-wider text-ink-soft">{p.year}</div>
                  <p className="text-ink-soft mt-1">{p.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-stamp text-[11px] tracking-widest text-marigold mb-2">SKILLS</div>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s.name} className="skill-chip text-[12px]">{s.name}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-8 py-5 border-t-2 border-ink bg-paper flex items-center justify-between flex-wrap gap-3">
          <span className="font-stamp text-[11px] tracking-widest text-ink-soft">VOL. I · EST. 2025</span>
          <a
            href={`mailto:${profile.email}?subject=Hello%20Elina`}
            className="btn-vintage"
          >
            Reach out
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
