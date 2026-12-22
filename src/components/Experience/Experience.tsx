import CardExperience from '../CardExperience/CardExperience';
import { experience } from '../../data/experience';
import { ui } from '../../data/labels';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experiencia" className="section" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section__title">
          {ui.sections.experience}
        </h2>

        <ol className="experience__list">
          {experience.map((item) => (
            <li key={item.companyName} className="experience__item">
              <CardExperience {...item} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
