import { ui } from '../../data/labels';
import { technologies } from '../../data/technologies';
import './Technologies.css';

export default function Technologies() {
  return (
    <section id="tecnologias" className="section" aria-labelledby="technologies-title">
      <div className="container">
        <h2 id="technologies-title" className="section__title">
          {ui.sections.technologies}
        </h2>

        <dl className="technologies__list">
          {technologies.map((group) => (
            <div key={group.label} className="technologies__group">
              <dt className="technologies__label">{group.label}</dt>
              <dd className="technologies__items">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
