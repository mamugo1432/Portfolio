import { ui } from '../../data/labels';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const externalLinks = socialLinks.filter((link) => link.external);

  return (
    <footer id="contacto" className="footer">
      <div className="container footer__inner">
        <div className="footer__main">
          <h2 className="footer__title">{ui.sections.contact}</h2>
          <a className="footer__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <ul className="footer__links" aria-label={ui.footer.linksLabel}>
            <li>
              <a
                className="footer__link"
                href={profile.cvUrl}
                download={profile.cvFileName}
              >
                {ui.nav.cv}
              </a>
            </li>
            {externalLinks.map((link) => (
              <li key={link.label}>
                <a
                  className="footer__link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
