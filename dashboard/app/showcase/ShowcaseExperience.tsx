'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  Glasses,
  HeartHandshake,
  Layers3,
  LockKeyhole,
  MessageCircle,
  MonitorPlay,
  ScanEye,
  ShieldCheck,
  Users,
} from 'lucide-react';

const audiences = [
  {
    id: 'individuals',
    label: 'Individuals',
    title: 'Build confidence through clear instruction.',
    copy: 'Structured learning paths, instructor guidance, and reflective practice designed around each participant’s experience level.',
    points: ['Foundational safety education', 'Guided learning milestones', 'Progress conversations'],
  },
  {
    id: 'organizations',
    label: 'Organizations',
    title: 'Bring teams into one learning environment.',
    copy: 'A configurable program framework for schools, teams, and organizations exploring simulation-supported education.',
    points: ['Program discovery and scoping', 'Group learning sessions', 'Facilitator-led review'],
  },
  {
    id: 'instructors',
    label: 'Instructors',
    title: 'Make instruction more consistent.',
    copy: 'A practical framework for instructors to organize learning objectives, guide discussion, and document session takeaways.',
    points: ['Session planning tools', 'Guided debrief structure', 'Learner progress notes'],
  },
];

const pathways = [
  {
    number: '01',
    icon: ShieldCheck,
    title: 'Safety & responsibility',
    copy: 'Start with safe conduct, responsible decision-making, and clear expectations before any simulated activity.',
    tag: 'FOUNDATION',
  },
  {
    number: '02',
    icon: Glasses,
    title: 'Immersive XR learning',
    copy: 'Explore instructor-led virtual environments designed to support attention, awareness, and learning objectives.',
    tag: 'SIMULATION',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Communication & judgment',
    copy: 'Practice clear communication, pause-and-assess habits, and thoughtful choices in guided scenarios.',
    tag: 'DECISION SKILLS',
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Review & reflection',
    copy: 'Close each learning cycle with instructor feedback, reflection, and documented next steps.',
    tag: 'AFTER-ACTION REVIEW',
  },
];

const capabilities = [
  { icon: MonitorPlay, title: 'Guided simulations', copy: 'Facilitated virtual learning experiences with defined objectives.' },
  { icon: ScanEye, title: 'Awareness exercises', copy: 'Observation, attention, and information-assessment activities.' },
  { icon: Users, title: 'Instructor-led sessions', copy: 'Human guidance stays at the center of the learning experience.' },
  { icon: Activity, title: 'Progress checkpoints', copy: 'Clear milestones and reflective feedback for each participant.' },
];

export default function ShowcaseExperience() {
  const [audience, setAudience] = useState('individuals');
  const selected = audiences.find((item) => item.id === audience) ?? audiences[0];

  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-30" aria-hidden="true">
        <div className="absolute -left-48 top-40 h-96 w-96 rounded-full bg-red-950 blur-[140px]" />
        <div className="absolute -right-48 top-[48rem] h-96 w-96 rounded-full bg-red-900/60 blur-[150px]" />
      </div>

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-5 py-3 sm:px-8">
          <Link href="/" className="group flex items-center gap-3 text-white no-underline">
            <span className="grid h-10 w-10 place-items-center border border-red-500/50 bg-red-950/40 text-lg font-black tracking-tighter text-white shadow-[0_0_25px_rgba(220,38,38,.18)]">WD</span>
            <span className="leading-tight">
              <span className="block text-sm font-black uppercase tracking-[.18em]">WISE DEFENSE</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[.24em] text-zinc-500">Train. Teach. Protect.</span>
            </span>
          </Link>
          <div className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[.14em] text-zinc-400 md:flex">
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#academy" className="transition hover:text-white">XR Academy</a>
            <a href="#pathways" className="transition hover:text-white">Pathways</a>
            <a href="#standards" className="transition hover:text-white">Our standard</a>
          </div>
          <Link href="/intake" className="inline-flex items-center gap-2 rounded-sm border border-red-500/70 bg-red-700 px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[.13em] text-white no-underline transition hover:bg-red-600">
            Request info <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      <section className="relative isolate min-h-[680px] overflow-hidden border-b border-white/10 sm:min-h-[760px]">
        <Image
          src="/hero-vr.webp"
          alt="Immersive virtual reality training environment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-black/35" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-24 sm:min-h-[760px] sm:px-8">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-3 border-l-2 border-red-500 bg-black/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[.28em] text-zinc-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_14px_#ef4444]" />
              WISE DEFENSE · TRAINING & TECHNOLOGY
            </div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.42em] text-red-400 sm:text-sm">Train. Teach. Protect.</p>
            <h1 className="max-w-4xl text-5xl font-black uppercase leading-[.94] tracking-[-.055em] sm:text-7xl lg:text-[6.5rem]">
              Readiness starts<br />
              <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent">with better</span>{' '}
              <span className="text-red-500">training.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              A modern learning experience bringing together safety education, instructor-led programs, and immersive XR simulation. Built around responsible practice, clear standards, and measurable learning.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#experience" className="inline-flex min-h-14 items-center justify-center gap-3 bg-red-700 px-7 text-xs font-black uppercase tracking-[.18em] text-white no-underline transition hover:bg-red-600">
                Explore the experience <ArrowRight size={17} />
              </a>
              <Link href="/intake" className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/25 bg-white/5 px-7 text-xs font-black uppercase tracking-[.18em] text-white no-underline backdrop-blur transition hover:border-white/60 hover:bg-white/10">
                Talk with our team <ChevronRight size={17} />
              </Link>
            </div>
            <div className="mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div><span className="block text-2xl font-black text-white sm:text-3xl">01</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.2em] text-zinc-500 sm:text-[10px]">Safety first</span></div>
              <div><span className="block text-2xl font-black text-white sm:text-3xl">XR</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.2em] text-zinc-500 sm:text-[10px]">Immersive learning</span></div>
              <div><span className="block text-2xl font-black text-white sm:text-3xl">360°</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.2em] text-zinc-500 sm:text-[10px]">Learning review</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.35em] text-red-400">The WISE Defense experience</p>
            <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl">More than a<br /><span className="text-zinc-500">training session.</span></h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-zinc-400">
            Every program begins with a learning objective and a safety standard. XR is one tool in the classroom, not a replacement for qualified instructors, responsible judgment, or real-world safety requirements.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="group border border-white/10 bg-gradient-to-b from-[#171717] to-[#0b0b0b] p-7 transition duration-300 hover:-translate-y-1 hover:border-red-500/50">
                <div className="mb-9 flex items-center justify-between">
                  <span className="text-xs font-black tracking-[.2em] text-zinc-600">0{index + 1}</span>
                  <Icon className="h-7 w-7 text-red-500 transition group-hover:scale-110" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-extrabold uppercase tracking-wide">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{item.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="academy" className="relative z-10 border-y border-white/10 bg-[#101010]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-32">
          <div className="relative min-h-[420px] overflow-hidden border border-white/10">
            <Image src="/training-lab.webp" alt="WISE Defense immersive training lab" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
              <span className="text-[10px] font-black uppercase tracking-[.3em] text-red-400">WISE Defense Academy</span>
              <p className="mt-3 max-w-md text-2xl font-black uppercase leading-tight sm:text-3xl">Learn with purpose. Review with clarity.</p>
            </div>
            <div className="absolute right-5 top-5 border border-white/25 bg-black/55 px-3 py-2 text-[9px] font-bold uppercase tracking-[.2em] text-white backdrop-blur">XR / Learning Lab</div>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.35em] text-red-400">Immersive learning, guided by people</p>
            <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl">Enter the<br /><span className="text-red-500">XR Academy.</span></h2>
            <p className="mt-7 text-base leading-8 text-zinc-400">
              The Academy concept combines instructor-led education with immersive environments and structured reflection. Programs are scoped to the audience, learning goals, available equipment, and appropriate safety requirements.
            </p>
            <div className="mt-8 space-y-4">
              {['Instructor-led orientation and safety briefing', 'Guided simulation with clear learning objectives', 'Facilitated review and participant reflection', 'Documented next steps and learning resources'].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/intake" className="mt-10 inline-flex items-center gap-3 border-b border-red-500 pb-3 text-xs font-black uppercase tracking-[.2em] text-white no-underline transition hover:text-red-400">
              Discuss an Academy program <ArrowRight size={16} />
            </Link>
            <p className="mt-5 text-xs leading-6 text-zinc-600">XR equipment, session formats, and program availability are confirmed during consultation. This showcase does not represent a live simulator booking or equipment compatibility guarantee.</p>
          </div>
        </div>
      </section>

      <section id="pathways" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="max-w-3xl">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[.35em] text-red-400">A clear learning journey</p>
          <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl">Four steps.<br /><span className="text-zinc-500">One standard.</span></h2>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-4">
          {pathways.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.number} className="relative min-h-[285px] border border-white/10 bg-[#101010] p-7">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black text-zinc-700">{item.number}</span>
                  <Icon className="h-7 w-7 text-red-500" strokeWidth={1.5} />
                </div>
                <p className="mt-9 text-[9px] font-black uppercase tracking-[.25em] text-red-400">{item.tag}</p>
                <h3 className="mt-3 text-xl font-black uppercase">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">{item.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-[#101010]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-[10px] font-black uppercase tracking-[.35em] text-red-400">Designed around your goals</p>
              <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl">One standard.<br /><span className="text-zinc-500">Different paths.</span></h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-zinc-500">Choose the audience that best describes your program to see how the learning experience can be structured.</p>
              <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Choose your audience">
                {audiences.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={audience === item.id}
                    aria-controls="audience-panel"
                    onClick={() => setAudience(item.id)}
                    className={`border px-4 py-3 text-[10px] font-black uppercase tracking-[.15em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 ${audience === item.id ? 'border-red-500 bg-red-700 text-white' : 'border-white/15 bg-black text-zinc-400 hover:border-white/40 hover:text-white'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div id="audience-panel" role="tabpanel" className="min-h-[320px] border border-white/10 bg-black p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-black uppercase tracking-[.25em] text-red-400">{selected.label} pathway</span>
                <HeartHandshake className="h-8 w-8 text-zinc-600" />
              </div>
              <h3 className="mt-9 max-w-xl text-3xl font-black uppercase leading-tight sm:text-4xl">{selected.title}</h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">{selected.copy}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {selected.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="h-1.5 w-1.5 bg-red-500" /> {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="standards" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.35em] text-red-400">The WISE Defense standard</p>
            <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl">Technology<br />with <span className="text-red-500">accountability.</span></h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400">
              We believe technology should make good instruction clearer, safer, and more accessible. Our approach puts responsible conduct, qualified human oversight, and honest program descriptions first.
            </p>
          </div>
          <div className="grid gap-3">
            {[
              { icon: LockKeyhole, title: 'Safety-led design', text: 'Clear boundaries and responsible-use expectations.' },
              { icon: BadgeCheck, title: 'Honest capabilities', text: 'No unverified certifications, outcomes, or live integrations.' },
              { icon: GraduationCap, title: 'Human instruction', text: 'Technology supports the instructor; it does not replace them.' },
              { icon: Layers3, title: 'Built to evolve', text: 'Programs can grow as equipment and verified capabilities are added.' },
            ].map((item) => {
              const Icon = item.icon;
              return <div key={item.title} className="flex gap-4 border border-white/10 bg-[#111] p-5">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-red-500" />
                <div><h3 className="text-sm font-black uppercase tracking-wide">{item.title}</h3><p className="mt-1 text-xs leading-6 text-zinc-500">{item.text}</p></div>
              </div>;
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 overflow-hidden border-y border-red-500/30 bg-gradient-to-r from-[#300707] via-[#160909] to-black">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-red-500/20" />
        <div className="absolute -right-4 -top-16 h-64 w-64 rounded-full border border-red-500/20" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.35em] text-red-300">Start a conversation</p>
            <h2 className="text-4xl font-black uppercase leading-[1.02] sm:text-5xl">Build a smarter<br />training experience.</h2>
            <p className="mt-5 text-sm leading-7 text-zinc-300">Tell us about your goals, audience, and learning environment. Our team can help identify a practical next step.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/intake" className="inline-flex min-h-14 items-center justify-center gap-3 bg-red-700 px-7 text-xs font-black uppercase tracking-[.17em] text-white no-underline transition hover:bg-red-600">Request information <ArrowRight size={16} /></Link>
            <Link href="/pricing" className="inline-flex min-h-14 items-center justify-center border border-white/25 px-7 text-xs font-black uppercase tracking-[.17em] text-white no-underline transition hover:bg-white/10">View training plans</Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-black px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <div><span className="font-black uppercase tracking-[.2em] text-zinc-300">WISE DEFENSE LLC</span><span className="mx-3 text-zinc-700">/</span>TRAIN. TEACH. PROTECT.</div>
          <div className="flex flex-wrap gap-5"><Link href="/" className="text-zinc-500 no-underline hover:text-white">Home</Link><Link href="/pricing" className="text-zinc-500 no-underline hover:text-white">Training</Link><Link href="/intake" className="text-zinc-500 no-underline hover:text-white">Contact</Link><Link href="/auth/login" className="text-zinc-500 no-underline hover:text-white">Member sign in</Link></div>
          <span>© {new Date().getFullYear()} WISE Defense LLC</span>
        </div>
      </footer>
    </main>
  );
}
