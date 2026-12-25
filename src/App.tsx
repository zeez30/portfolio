import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ReadingNotes from './components/ReadingNotes';
import Privacy from './components/Privacy';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="shell" id="content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <ReadingNotes />
        <Contact />
        <Privacy />
      </main>
      <Footer />
    </>
  );
}
