import { useEffect, useRef, useState } from 'react';
import { ui } from '../../data/labels';
import { NAV_ITEMS } from '../../data/navigation';
import { profile } from '../../data/profile';
import './SiteNav.css';

export default function SiteNav() {
  const [activeId, setActiveId] = useState('');
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const targets = ['inicio', ...NAV_ITEMS.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (targets.length === 0 || !('IntersectionObserver' in window)) {
      return;
    }

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        });

        if (visible.has('inicio')) {
          setActiveId('');
          return;
        }

        const firstVisible = NAV_ITEMS.find((item) => visible.has(item.id));

        if (firstVisible) {
          setActiveId(firstVisible.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <nav className="site-nav" aria-label={ui.nav.ariaLabel}>
      <div className="container site-nav__inner">
        <a className="site-nav__brand" href="#inicio" onClick={() => setActiveId('')}>
          {profile.name}
        </a>

        <ul className="site-nav__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                className="site-nav__link"
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'location' : undefined}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          className="site-nav__cv"
          href={profile.cvUrl}
          download={profile.cvFileName}
        >
          {ui.nav.cv}
        </a>

        <details className="site-nav__mobile" ref={detailsRef}>
          <summary className="site-nav__summary">{ui.nav.sections}</summary>
          <ul className="site-nav__mobile-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  className="site-nav__link"
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={() => {
                    setActiveId(item.id);
                    closeMenu();
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </nav>
  );
}
