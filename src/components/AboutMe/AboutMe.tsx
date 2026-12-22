import { ui } from '../../data/labels';
import { profile } from '../../data/profile';
import './AboutMe.css';

export default function AboutMe() {
  return (
    <section id="sobre-mi" className="section" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className="section__title">
          {ui.sections.about}
        </h2>

        <p className="about__bio">{profile.bio}</p>
      </div>
    </section>
  );
}
