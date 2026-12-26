import Rosette from './Rosette';

export default function Hero() {
  return (
    <section className="hero atlas-hero" id="home" aria-labelledby="name">
      <div className="hero-top"><span className="tiny"><span className="signal" aria-hidden="true" /> Personal archive / {new Date().getFullYear()}</span><span className="tiny">Edinburgh · Scotland</span></div>
      <div className="hero-main">
        <div className="intro">
          <div className="eyebrow"><span className="hero-cross" aria-hidden="true">✳</span> MEng · Software Engineering</div>
          <h1 id="name">Syeda <span>Zaidi<span className="title-dot" aria-hidden="true">.</span></span></h1>
          <p className="role">MEng Software Engineering student at Edinburgh Napier University.</p>
          <div className="actions"><a className="btn primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a><a className="btn" href="#contact">Get in touch <span aria-hidden="true">↗</span></a></div>
          <div className="hero-index" aria-label="Portfolio sections"><a href="#projects"><span>01 / ARCHIVE</span><strong>07</strong><span>Projects ↗</span></a><a href="#skills"><span>02 / METHOD</span><strong>03</strong><span>Disciplines ↗</span></a><a href="#reading-notes"><span>03 / NOTES</span><strong>05</strong><span>Book ratings ↗</span></a></div>
        </div>
        <div className="visual atlas-visual"><Rosette /><p className="atlas-caption"><span aria-hidden="true">◆</span> Select a highlighted node to explore a project.</p><div className="atlas-mobile-links" aria-label="Featured project links"><a href="#project-clearpath">Design ↗</a><a href="#project-image-analysis">Research ↗</a><a href="#project-maths-practice">Build ↗</a></div></div>
      </div>
      <div className="metadata"><div><span>Discipline</span>Software Engineering</div><div><span>Focus</span>Front-end · UI/UX</div><div><span>Graduation</span>2027</div></div>
    </section>
  );
}
