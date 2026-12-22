import type { ExperienceData } from '../../data/experience';
import './CardExperience.css';

function formatDate(value: string): string {
  const [year, month] = value.split(' ');
  return year && month ? `${month} ${year}` : value;
}

export default function CardExperience({ companyName, title, phases }: ExperienceData) {
  return (
    <article className="experience-card">
      <header className="experience-card__header">
        <h3 className="experience-card__company">{companyName}</h3>
        <p className="experience-card__title">{title}</p>
      </header>

      <ol className="experience-card__phases">
        {phases.map((phase) => (
          <li key={phase.initialDate} className="experience-phase">
            <div className="experience-phase__meta">
              <p className="experience-phase__date">
                {formatDate(phase.initialDate)} — {formatDate(phase.finishDate)}
              </p>
            </div>

            <div className="experience-phase__body">
              {phase.optionalTitle && (
                <p className="experience-card__note">{phase.optionalTitle}</p>
              )}
              <ul className="experience-phase__contributions">
                {phase.contributions.map((contribution) => (
                  <li key={contribution} className="experience-card__description">
                    {contribution}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
