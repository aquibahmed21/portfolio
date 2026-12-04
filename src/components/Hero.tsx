import { ArrowDown, Download, Github } from 'lucide-react';
import Particles from './Particles';
import Typing from './Typing';
import Resume from './../assets/Aquib_Ahmed_Resume.pdf';

const roles = ['Senior Web Developer', 'Frontend Team Lead', 'Linux enthusiast', 'Nature lover'];

const facts = [
  { value: '8+', label: 'years on the web' },
  { value: '20', label: 'languages shipped in Saarathy' },
  { value: '1', label: 'phone running as my server' },
];

const Hero = () => (
  <section id="home" className="relative overflow-hidden pt-28 pb-12 sm:pt-36 md:pb-16">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          'radial-gradient(640px 420px at 12% 0%, rgba(59,130,246,0.22), transparent 70%), radial-gradient(520px 380px at 92% 25%, rgba(16,185,129,0.14), transparent 70%)',
      }}
    />
    <Particles />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07080d] to-transparent" />

    <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <span className="chip gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Bengaluru, India
        </span>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Hi, I'm Aquib.
          <span className="mt-2 block min-h-[1.2em] font-serif font-normal italic text-blue-300">
            <Typing words={roles} />
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
          I've been building for the web for eight years and lead the frontend at Aahlaad, where I work on Saarathy, a
          self-hosted office suite. After hours I'm usually on Linux Mint writing small tools for my own desktop, or
          away from the screen altogether, somewhere green.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">View my work <ArrowDown size={16} /></a>
          <a href={Resume} download="Aquib_Ahmed_Resume.pdf" className="btn btn-ghost"><Download size={16} /> Download CV</a>
          <a href="https://github.com/aquibahmed21" target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Github size={16} /> GitHub</a>
        </div>
      </div>

      {/* a terminal, because that's where I actually live */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0d14]/90 shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 border-b border-white/[0.08] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-3 font-mono text-xs text-slate-500">aquib@mint: ~</span>
          </div>
          <div className="space-y-1 p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
            <p><span className="text-emerald-400">$</span> <span className="text-slate-200">whoami</span></p>
            <p className="text-slate-400">aquib, web developer</p>
            <p className="pt-2"><span className="text-emerald-400">$</span> <span className="text-slate-200">cat now.txt</span></p>
            <p className="text-slate-400">- leading frontend on Saarathy</p>
            <p className="text-slate-400">- writing Cinnamon desklets</p>
            <p className="text-slate-400">- running llama.cpp on a phone</p>
            <p className="pt-2"><span className="text-emerald-400">$</span> <span className="animate-blink text-slate-200">▍</span></p>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
          {facts.map((f) => (
            <div key={f.label} className="rounded-xl border border-white/[0.08] px-2 py-3">
              <dt className="text-2xl font-semibold text-white">{f.value}</dt>
              <dd className="mt-0.5 text-xs leading-snug text-slate-500">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Hero;
