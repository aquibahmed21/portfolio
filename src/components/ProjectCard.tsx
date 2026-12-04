import { Github, ArrowUpRight, Images } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  className?: string;
  galleryCount?: number;
  onOpenGallery?: () => void;
}

const link = 'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors';

const ProjectCard = ({ title, description, image, tags, githubUrl, liveUrl, className = '', galleryCount = 0, onOpenGallery }: ProjectCardProps) => (
  <article className={`card card-hover group flex flex-col overflow-hidden [transform-style:flat] ${className}`}>
    <button
      type="button"
      onClick={onOpenGallery}
      aria-label={`View ${title} gallery`}
      className="relative block w-full cursor-zoom-in overflow-hidden border-b border-white/[0.06] text-left"
    >
      <img
        src={image}
        alt={`${title} screenshot`}
        width={500}
        height={192}
        loading="lazy"
        decoding="async"
        className="h-44 w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] sm:h-48"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/70 to-transparent" />
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur-sm transition group-hover:bg-blue-500">
        <Images size={13} /> {galleryCount > 1 ? `${galleryCount} screenshots` : 'View'}
      </span>
    </button>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((t) => <span key={t} className="chip">{t}</span>)}
      </div>
      <div className="mt-auto flex gap-2 pt-5">
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={`${link} bg-white text-slate-900 hover:bg-blue-100`}>
            Open <ArrowUpRight size={14} />
          </a>
        )}
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={`${link} border border-white/15 text-white hover:bg-white/10`}>
            <Github size={14} /> Source
          </a>
        )}
        {!liveUrl && !githubUrl && <span className="py-1.5 text-sm text-slate-500">Not published yet</span>}
      </div>
    </div>
  </article>
);

export default ProjectCard;
