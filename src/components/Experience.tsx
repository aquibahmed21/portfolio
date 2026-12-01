import { Briefcase, ExternalLink } from 'lucide-react';

const saarathyFeatures = [
  'Chat',
  'Calls & meetings',
  'Email',
  'Calendar',
  'Tasks',
  'Files',
  'Office docs',
  'Helpdesk',
  'Website builder',
  'Admin',
];

const stack = ['TypeScript', 'JavaScript', 'React', 'jQuery', 'HTML5', 'CSS3'];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="text-blue-500 mt-1 shrink-0">
              <Briefcase className="w-8 h-8" />
            </div>
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold">Team Lead, Frontend</h3>
              <p className="text-gray-600 mt-1">
                <a
                  href="https://aahlaad.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-600 transition-colors"
                >
                  Aahlaad Software Pvt. Ltd.
                </a>
                <span className="mx-2">·</span>
                Bengaluru
                <span className="mx-2">·</span>
                Sep 2018 to present
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
            <p>
              I lead the frontend of{' '}
              <a
                href="https://saarathy.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-500 hover:text-blue-600 transition-colors"
              >
                Saarathy
                <ExternalLink size={14} />
              </a>
              , a self-hosted office suite that companies run on their own server, under their own brand. I worked
              on it from the early days through delivery to customers, and it now ships in 20 languages.
            </p>
            <div className="flex flex-wrap gap-2" aria-label="What Saarathy includes">
              {saarathyFeatures.map((feature) => (
                <span key={feature} className="px-3 py-1 bg-gray-100 text-sm text-gray-600 rounded-full">
                  {feature}
                </span>
              ))}
            </div>
            <p>
              Besides writing code, I review pull requests, mentor newer developers, and work with project
              managers, QA and customers to turn requirements into features and sort out technical issues.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-gray-700 mr-1">Day-to-day stack:</span>
              {stack.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-blue-50 text-sm text-blue-600 rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <h4 className="font-semibold text-lg mb-3">Other projects I worked on there</h4>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>
                A communication platform for organisations (messaging, email and calls) on web and mobile, with a
                TypeScript and jQuery frontend and a C++ backend.
              </li>
              <li>
                A marketplace for used vehicles, with a verification step to keep listings honest. React, Redux
                and PHP.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
