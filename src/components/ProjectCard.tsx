import { Github, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
}

const iconLink =
  'p-2 bg-white rounded-full hover:bg-blue-500 hover:text-white transition-colors';

const ProjectCard = ({ title, description, image, tags, githubUrl, liveUrl }: ProjectCardProps) => {
  const hasLinks = Boolean(githubUrl || liveUrl);

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden group flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={`${title} screenshot`}
          width={500}
          height={192}
          loading="lazy"
          decoding="async"
          className="w-full h-48 object-cover object-top transform group-hover:scale-110 transition-transform duration-300"
        />
        {hasLinks && (
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code`}
                className={iconLink}
              >
                <Github size={20} />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title}`}
                className={iconLink}
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-100 text-sm text-gray-600 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        {/* The hover overlay can't be used on touch screens, so show plain links there too. */}
        {hasLinks && (
          <div className="flex gap-4 mt-4 text-sm md:hidden">
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                Source
              </a>
            )}
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                Open
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
