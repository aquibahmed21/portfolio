import ProjectCard from './ProjectCard';
import saarathy from '../images/proj-saarathy.webp';
import meshcall from '../images/proj-meshcall.webp';
import server from '../images/proj-server.webp';
import jamat from '../images/proj-jamat.webp';
import resumeBuilder from '../images/proj-resume.webp';
import expense from '../images/proj-expense.webp';

const GH = 'https://github.com/aquibahmed21';
const PAGES = 'https://aquibahmed21.github.io';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Saarathy Suite',
      description:
        'Self-hosted office suite with chat, calls, email, calendar, tasks, files and a website builder, under the customer\'s own brand. I lead its frontend at Aahlaad.',
      image: saarathy,
      tags: ['TypeScript', 'JavaScript', 'React', 'jQuery'],
      liveUrl: 'https://saarathy.in/',
    },
    {
      id: 2,
      title: 'MeshCall',
      description:
        'Video and voice calls in the browser and on Android: 1:1, groups, open invites and live streaming. No media server, audio and video go browser to browser.',
      image: meshcall,
      tags: ['WebRTC', 'TypeScript', 'Vite', 'Capacitor'],
      githubUrl: `${GH}/meshcall`,
      liveUrl: `${PAGES}/meshcall/`,
    },
    {
      id: 3,
      title: 'A Phone That Works as My Server',
      description:
        'An Android app that runs Node, a Cloudflare tunnel and a small language model on the phone, so it serves my other projects. The chat page talks to the model on the phone.',
      image: server,
      tags: ['Kotlin', 'Node.js', 'llama.cpp', 'Cloudflare Tunnel'],
      githubUrl: `${GH}/vps-manager`,
      liveUrl: `${PAGES}/server/`,
    },
    {
      id: 4,
      title: 'Jamaat Manager',
      description:
        'Mobile-first app to track members, Ameer appointments, expenses and the daily programme. Plain TypeScript with no libraries, and it works offline.',
      image: jamat,
      tags: ['TypeScript', 'PWA', 'IndexedDB'],
      githubUrl: `${GH}/jamat`,
      liveUrl: `${PAGES}/jamat/`,
    },
    {
      id: 5,
      title: 'Resume Builder',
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
      description:
        'A local website to browse, edit and import entries in an expense backup file. A single HTML file with SQLite inside; nothing is uploaded. Not published yet.',
      image: expense,
      tags: ['TypeScript', 'SQLite (WASM)', 'Vite'],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">Featured Projects</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Saarathy is my day job. The rest are things I built in my own time because I wanted them to exist.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
        <p className="text-center text-gray-600 mt-12">
          More on{' '}
          <a
            href={GH}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-600 transition-colors"
          >
            my GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default Projects;
