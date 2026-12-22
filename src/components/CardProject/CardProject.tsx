import { useState } from 'react';
import type { ProjectData } from '../../data/projects';
import { ui } from '../../data/labels';
import './CardProject.css';

interface CardProjectProps {
  project: ProjectData;
}

export default function CardProject({ project }: CardProjectProps) {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const visibleImages = project.images.filter((image) => !failedImages.includes(image.src));

  const markImageFailed = (src: string) => {
    setFailedImages((current) => (current.includes(src) ? current : [...current, src]));
  };

  return (
    <article className="project-card">
      <header className="project-card__header">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>
      </header>

      {visibleImages.length > 0 && (
        <div
          className={
            visibleImages.length === 1
              ? 'project-card__media project-card__media--single'
              : 'project-card__media'
          }
        >
          {visibleImages.map((image) => (
            <figure key={image.src} className="project-card__figure">
              <img
                className="project-card__image"
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                onError={() => markImageFailed(image.src)}
              />
              <figcaption className="project-card__caption">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <dl className="project-card__facts">
        <div className="project-card__fact">
          <dt>{ui.project.what}</dt>
          <dd>{project.description}</dd>
        </div>
        <div className="project-card__fact">
          <dt>{ui.project.role}</dt>
          <dd>{project.role}</dd>
        </div>
        <div className="project-card__fact">
          <dt>{ui.project.decision}</dt>
          <dd>{project.decision}</dd>
        </div>
        <div className="project-card__fact">
          <dt>{ui.project.stack}</dt>
          <dd>{project.technologies.join(', ')}</dd>
        </div>
      </dl>

      <div className="project-card__links">
        {project.links.map((link) => (
          <a
            key={link.label}
            className="project-card__link"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
