import { lazy, Suspense, useState } from 'react';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import Tilt from './Tilt';
import saarathy from '../images/proj-saarathy.webp';
import meshcall from '../images/proj-meshcall.webp';
import server from '../images/proj-server.webp';
import mint from '../images/proj-mint.webp';
import resumeBuilder from '../images/proj-resume.webp';
import expense from '../images/proj-expense.webp';

const Gallery = lazy(() => import('./Gallery'));

// Drop images into src/images/gallery/<galleryKey>/ and they appear here. A file named cover.* becomes the card thumbnail.
const galleryFiles = import.meta.glob('../images/gallery/*/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const filesFor = (key: string) =>
  Object.entries(galleryFiles)
    .filter(([path]) => path.split('/').slice(-2)[0] === key)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
const isCover = (path: string) => /^cover\./i.test(path.split('/').pop()!);
const galleryFor = (key: string): string[] =>
  filesFor(key).filter(([path]) => !isCover(path)).map(([, url]) => url);
const coverFor = (key: string, fallback: string): string =>
  filesFor(key).find(([path]) => isCover(path))?.[1] ?? fallback;

const GH = 'https://github.com/aquibahmed21';
const PAGES = 'https://aquibahmed21.github.io';

const Projects = () => {
  const [open, setOpen] = useState<{ title: string; images: string[] } | null>(null);
  const projects = [
    {
      id: 1,
      className: 'lg:col-span-2',
      title: 'Saarathy Suite',
      galleryKey: 'saarathy',
      description:
        'Self-hosted office suite with chat, calls, email, calendar, tasks, files and a website builder, under the customer\'s own brand. I lead its frontend at Aahlaad.',
      image: saarathy,
      tags: ['TypeScript', 'JavaScript', 'React', 'jQuery'],
      liveUrl: 'https://saarathy.in/',
    },
    {
      id: 2,
      title: 'MeshCall',
      galleryKey: 'meshcall',
      description:
        'Video and voice calls in the browser and on Android: 1:1, groups, open invites and live streaming. No media server, audio and video go browser to browser.',
      image: meshcall,
      tags: ['WebRTC', 'TypeScript', 'Vite', 'Capacitor'],
      githubUrl: `${GH}/meshcall`,
      liveUrl: `${PAGES}/meshcall/`,
    },
    {
      id: 4,
      title: 'Linux Mint Desklets & Applets',
      galleryKey: 'mint',
      description:
        'Tools for my own Cinnamon desktop. A system monitor desklet that cannot freeze the desktop, because a background service writes the numbers and the desklet only reads them. And a panel applet that switches Claude Code between Claude and a local model.',
      image: mint,
      tags: ['Cinnamon', 'JavaScript', 'Python', 'systemd'],
    },
    {
      id: 3,
      className: 'lg:col-span-2',
      title: 'A Phone That Works as My Server',
      galleryKey: 'server',
      description:
        'An Android app that runs Node, a Cloudflare tunnel and a small language model on the phone, so it serves my other projects. The chat page talks to the model on the phone.',
      image: server,
      tags: ['Kotlin', 'Node.js', 'llama.cpp', 'Cloudflare Tunnel'],
      githubUrl: `${GH}/vps-manager`,
      liveUrl: `${PAGES}/server/`,
    },
    {
      id: 5,
      className: 'lg:col-span-2',
      title: 'Resume Builder',
      galleryKey: 'resume',
      description:
        'Fill in your details once and export a resume in one of seven layouts, two of them built for applicant tracking systems. Runs entirely in the browser.',
      image: resumeBuilder,
      tags: ['React', 'TypeScript'],
      githubUrl: `${GH}/ResumeBuilder`,
      liveUrl: `${PAGES}/ResumeBuilder/`,
    },
    {
      id: 6,
      title: 'Expense Studio',
      galleryKey: 'expense',
      description:
        'A local website to browse, edit and import entries in an expense backup file. A single HTML file with SQLite inside; nothing is uploaded. Not published yet.',
      image: expense,
      tags: ['TypeScript', 'SQLite (WASM)', 'Vite'],
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="h2">Featured work.</h2>
          <p className="mt-3 max-w-2xl">
            Saarathy is my day job. The rest are things I built in my own time because I wanted them to exist.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 80} className={`flex ${project.className ?? ''}`}>
              <Tilt className="w-full" max={5}>
                <ProjectCard
                  {...project}
                  image={coverFor(project.galleryKey, project.image)}
                  className="h-full w-full"
                  galleryCount={galleryFor(project.galleryKey).length}
                  onOpenGallery={() => setOpen({ title: project.title, images: galleryFor(project.galleryKey) })}
                />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center">
          More on{' '}
          <a href={GH} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
            my GitHub
          </a>
          .
        </p>
      </div>
      {open && (
        <Suspense fallback={null}>
          <Gallery title={open.title} images={open.images} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  );
};

export default Projects;
