import { useState } from 'react';
import { ui } from '../../data/labels';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import './Header.css';

export default function Header() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const showPortrait = !heroImageFailed;
  const availabilityLine = `${profile.availability.status}. ${profile.availability.location}. ${profile.availability.workMode}.`;

  return (
    <header id="inicio" className="hero">
      <div
        className={
          showPortrait ? 'container hero__inner' : 'container hero__inner hero__inner--single'
        }
      >
        <div className="hero__intro">
          <p className="hero__role">{profile.role}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__availability">{availabilityLine}</p>

          <div className="hero__cta">
            <div className="hero__actions">
              <a
                className="button button--primary"
                href={profile.cvUrl}
                download={profile.cvFileName}
              >
                {ui.hero.downloadCv}
              </a>
              <a className="hero__projects-link" href="#proyectos">
                {ui.hero.viewProjects}
              </a>
            </div>

            <ul className="hero__contact" aria-label={ui.hero.contactLabel}>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="hero__contact-link"
                    href={link.url}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {showPortrait && (
          <img
            className="hero__portrait"
            src={profile.photo}
            alt={profile.photoAlt}
            fetchPriority="high"
            onError={() => setHeroImageFailed(true)}
          />
        )}
      </div>
    </header>
  );
}
