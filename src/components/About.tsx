import { Code2, Gauge, Users, Wrench, Github, Linkedin, FileText, Terminal, Trees } from 'lucide-react';
import Reveal from './Reveal';
import Tilt from './Tilt';
import Resume from './../assets/Aquib_Ahmed_Resume.pdf';

const principles = [
  { icon: Code2, title: 'Clean code', text: 'Maintainable, readable, easy for the next person to change.' },
  { icon: Gauge, title: 'Performance', text: 'Fast to load and smooth to use, on ordinary phones too.' },
  { icon: Users, title: 'Leading the team', text: 'Code reviews, mentoring and turning requirements into working features.' },
  { icon: Wrench, title: 'Getting set up', text: 'Servers, tunnels, toolchains. I get things running quickly.' },
];

const links = [
  { icon: Github, label: 'GitHub', sub: 'aquibahmed21', href: 'https://github.com/aquibahmed21' },
  { icon: Linkedin, label: 'LinkedIn', sub: 'aquibahmed21', href: 'https://www.linkedin.com/in/aquibahmed21/' },
  { icon: FileText, label: 'Résumé', sub: 'PDF, 2 pages', href: Resume },
];

const About = () => (
  <section id="about" className="section">
    <div className="container-x">
      <Reveal>
        <p className="eyebrow">About</p>
        <h2 className="h2 max-w-2xl">A senior web developer who still writes code every day.</h2>
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <Reveal className="card p-6 sm:p-8 lg:col-span-7">
          <p className="text-lg leading-relaxed text-slate-300">
            I'm a frontend team lead with 8+ years of experience. I joined Aahlaad in 2018, was promoted to senior
            engineer after three years, and now lead the frontend team. I work mostly in React, TypeScript and
            JavaScript, and I build side projects in my own time.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {principles.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-medium text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="grid gap-3 lg:col-span-5 lg:grid-rows-3">
          {links.map(({ icon: Icon, label, sub, href }) => (
            <Tilt key={label} max={6} className="h-full"><a href={href} target="_blank" rel="noopener noreferrer" className="card card-hover group flex h-full items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-white"><Icon size={20} /></div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-white">{label}</div>
                <div className="text-sm text-slate-500">{sub}</div>
              </div>
              <span className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-blue-400">→</span>
            </a></Tilt>
          ))}
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <p className="eyebrow">Off the clock</p>
        <h3 className="mt-3 max-w-2xl font-serif text-2xl italic text-white sm:text-3xl">
          Linux on the desk, green outside the window.
        </h3>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="flex gap-4">
            <Terminal className="mt-1 shrink-0 text-emerald-400" size={22} />
            <p className="leading-relaxed">
              I run Linux Mint every day and enjoy making it fit me. That is where my desklets and panel applets come
              from, and why I like setting up servers, tunnels and toolchains more than most people would admit.
            </p>
          </div>
          <div className="flex gap-4">
            <Trees className="mt-1 shrink-0 text-emerald-400" size={22} />
            <p className="leading-relaxed">
              Away from the keyboard I like being in nature. Trees, quiet and open sky are how I reset, and I usually
              come back to a problem with a better idea than the one I left with.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
