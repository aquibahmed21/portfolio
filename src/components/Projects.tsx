import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import ProjectCard from './ProjectCard';
import project1 from '../images/project-1.webp';
import project2 from '../images/project-2.webp';
import project3 from '../images/project-3.webp';
import project4 from '../images/project-4.webp';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Static Web Hosting Platform',
      description: 'A full-featured online store with React and Node.js',
      image: project1,
      tags: ['HTML', 'CSS', 'Typescript', 'Google Protobuf'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates',
      image: project2,
      tags: ['HTML', 'CSS', 'Typescript', 'Google Protobuf'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Modern portfolio website with animations',
      image: project3,
      tags: ['React', 'TypeScript', 'Tailwind'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 4,
      title: 'Crypto Tracker and Managment App',
      description: 'Manage your crypto portfolio and get alerts when your portfolio is in profit or loss. Powered by WazirX.',
      image: project4,
      tags: ['React', 'TypeScript', 'Tailwind'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;