import { useEffect, useState } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import logo from '../images/logo.svg';

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    // Sections below the fold are lazy, so observe again once they exist.
    const t = window.setTimeout(() => {
      navItems.forEach((n) => { const el = document.getElementById(n.id); if (el && !els.includes(el)) io.observe(el); });
    }, 1200);
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <div
        className={`mx-auto max-w-4xl rounded-2xl border transition-colors duration-300 ${
          scrolled || open ? 'border-white/10 bg-[#0b0d14]/90 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="flex h-14 items-center justify-between pl-4 pr-2">
          <a href="#home" className="flex items-center gap-2.5 font-semibold text-white" onClick={() => setOpen(false)}>
            <img src={logo} alt="" width={28} height={28} className="h-7 w-7" />
            <span>Aquib Ahmed</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === n.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-1 md:flex">
            <a href="https://github.com/aquibahmed21" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/aquibahmed21/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white"><Linkedin size={18} /></a>
          </div>

          <button
            className="rounded-full p-2.5 text-white hover:bg-white/10 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-white/10 p-2 md:hidden" aria-label="Mobile">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-white/10">
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
