import { ExternalLink } from 'lucide-react';
import Reveal from './Reveal';

const features = ['Chat', 'Calls & meetings', 'Email', 'Calendar', 'Tasks', 'Files', 'Office docs', 'Helpdesk', 'Website builder', 'Admin'];
const stack = ['TypeScript', 'JavaScript', 'React', 'jQuery', 'HTML5', 'CSS3'];

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-x">
      <Reveal>
        <p className="eyebrow">Experience</p>
        <h2 className="h2">Where I work.</h2>
      </Reveal>

      <Reveal className="card mt-10 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Team Lead, Frontend</h3>
            <p className="mt-1">
              <a href="https://aahlaad.in/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                Aahlaad Software Pvt. Ltd.
              </a>
              <span className="text-slate-500"> · Bengaluru</span>
            </p>
          </div>
          <span className="chip self-start">Sep 2018 – present</span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 leading-relaxed lg:col-span-3">
            <p>
              I lead the frontend of{' '}
              <a href="https://saarathy.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300">
                Saarathy <ExternalLink size={13} />
              </a>
              , a self-hosted office suite that companies run on their own server, under their own brand. I worked on
              it from the early days through delivery to customers, and it now ships in 20 languages.
            </p>
            <p>
              Besides writing code, I review pull requests, mentor newer developers, and work with project managers,
              QA and customers to turn requirements into features and sort out technical issues.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="mr-1 text-sm text-slate-300">Day-to-day stack</span>
              {stack.map((t) => <span key={t} className="chip border-blue-400/20 bg-blue-400/10 text-blue-200">{t}</span>)}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-medium text-white">What Saarathy includes</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {features.map((f) => <span key={f} className="chip">{f}</span>)}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.08] pt-6">
          <h4 className="text-sm font-medium text-white">Other projects there</h4>
          <ul className="mt-3 grid gap-3 text-sm leading-relaxed md:grid-cols-2">
            <li className="rounded-xl bg-white/[0.03] p-4">
              A communication platform for organisations (messaging, email and calls) on web and mobile, with a TypeScript
              and jQuery frontend and a C++ backend.
            </li>
            <li className="rounded-xl bg-white/[0.03] p-4">
              A marketplace for used vehicles, with a verification step to keep listings honest. React, Redux and PHP.
            </li>
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Experience;
