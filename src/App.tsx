import SiteNav from './components/SiteNav/SiteNav';
import Header from './components/Header/Header';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Technologies from './components/Technologies/Technologies';
import AboutMe from './components/AboutMe/AboutMe';
import Footer from './components/Footer/Footer';
import { ui } from './data/labels';
import './App.css';

function App() {
  return (
    <>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(event) => {
          event.preventDefault();
          const content = document.getElementById('contenido');

          if (!content) {
            return;
          }

          content.focus({ preventScroll: true });
          content.scrollIntoView({ block: 'start' });
          window.history.replaceState(null, '', '#contenido');
        }}
      >
        {ui.skipLink}
      </a>
      <SiteNav />
      <main id="contenido" tabIndex={-1}>
        <Header />
        <AboutMe />
        <Projects />
        <Experience />
        <Technologies />
      </main>
      <Footer />
    </>
  );
}

export default App;
