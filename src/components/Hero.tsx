import { useState } from 'react';

export default function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);
  return (
    <section className="hero" id="home" aria-labelledby="name"><div className="hero-top"><span className="tiny">Personal archive / {new Date().getFullYear()}</span><span className="tiny">Edinburgh · Scotland</span></div><div className="hero-main"><div className="intro"><div className="eyebrow">MEng · Software Engineering</div><h1 id="name">Syeda <span>Zaidi</span></h1><p className="role">MEng Software Engineering student at Edinburgh Napier University.</p><div className="actions"><a className="btn primary" href="#projects">Explore my work</a><a className="btn" href="#contact">Get in touch</a></div></div><div className={`visual${motionPaused ? ' motion-paused' : ''}`}><img className="mesh-frame" src="/project-art/rosette-frame.svg" alt="" aria-hidden="true" /><img className="mesh" src="/project-art/rosette.svg" alt="Original abstract wireframe rosette glowing burgundy" /><button className="motion-control" type="button" onClick={() => setMotionPaused(value => !value)}>{motionPaused ? 'Resume motion' : 'Pause motion'}</button></div></div><div className="metadata"><div><span>Discipline</span> Software Engineering</div><div><span>Focus</span> Front-end · UI/UX</div><div><span>Graduation</span> 2027</div></div></section>
  );
}
