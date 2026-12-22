import CardProject from '../CardProject/CardProject';
import { ui } from '../../data/labels';
import { projects } from '../../data/projects';
import './Projects.css';

export default function Projects() {
  return (
    <section id="proyectos" className="section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section__title">
          {ui.sections.projects}
        </h2>

        <div className="projects__list">
          {projects.map((project) => (
            <CardProject key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
