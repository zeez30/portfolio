import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ReadingNotes from './components/ReadingNotes';
import Privacy from './components/Privacy';
import Contact from './components/Contact';
import { projects } from './data';

type View = 'home' | 'projects' | 'skills' | 'reading-notes' | 'contact';
const tabs: {id:View;number:string;name:string;description:string}[] = [
  {id:'home',number:'00',name:'Profile',description:'About me'},
  {id:'projects',number:'01',name:'Work archive',description:'Seven case studies'},
  {id:'skills',number:'02',name:'Approach',description:'How I work'},
  {id:'reading-notes',number:'03',name:'Reading room',description:'My reading shelf'},
  {id:'contact',number:'04',name:'Contact',description:'Get in touch'},
];
function getRoute(): {view:View;selected:string} {
  const hash=window.location.hash.slice(1);
  if(hash.startsWith('project-')){
    const selected=hash.slice(8);
    if(projects.some(p=>p.id===selected))return {view:'projects',selected};
  }
  if(hash==='projects')return {view:'projects',selected:'maths-practice'};
  if(hash==='skills'||hash==='reading-notes'||hash==='contact')return {view:hash,selected:'maths-practice'};
  return {view:'home',selected:'maths-practice'};
}
export default function App() {
  const [route,setRoute]=useState(getRoute);
  useEffect(()=>{
    const onHash=()=>{
      if(location.hash==='#content')return;
      setRoute(getRoute());
      window.requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}));
    };
    window.addEventListener('hashchange',onHash);
    return()=>window.removeEventListener('hashchange',onHash);
  },[]);
  const active=tabs.find(t=>t.id===route.view)!;
  return <div className="archive-app">
    <a className="skip" href="#content" onClick={event=>{event.preventDefault();document.getElementById('content')?.focus();}}>Skip to content</a>
    <aside className="archive-rail" aria-label="Personal archive navigation">
      <a className="archive-brand" href="#home" aria-label="Syeda Zaidi, profile"><span lang="ur" dir="rtl">سیدہ زیدی</span><small>PERSONAL ARCHIVE</small></a>
      <div className="rail-header"><span>DIRECTORY / SZ</span><span>2026</span></div>
      <nav className="archive-nav" aria-label="Main navigation">
       {tabs.map(t=><a key={t.id} href={'#'+t.id} aria-current={route.view===t.id?'page':undefined}><span className="rail-number">{t.number}</span><span><strong>{t.name}</strong><small>{t.description}</small></span><span className="rail-arrow" aria-hidden="true">↗</span></a>)}
      </nav>
      <div className="rail-context"><span className="signal" aria-hidden="true" /><span>EDINBURGH · SCOTLAND</span><div>Software Engineering</div><div>Graduation 2027</div></div>
      <div className="rail-links"><a href="https://github.com/zeez30" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/syeda-zaidi-16b3a0252/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div>
    </aside>
    <main className="archive-workspace" id="content" tabIndex={-1}>
      <div className="workspace-bar"><span><span className="signal" aria-hidden="true"/> SZ / {active.number} <span className="divider">/</span> {active.name}</span><span>PORTFOLIO · {new Date().getFullYear()}</span></div>
      <div className="workspace-view" key={route.view}>
        {route.view==='home' && <><Hero/><About/><div className="archive-next"><span>Continue exploring</span><a href="#projects">Open the work archive <span aria-hidden="true">↗</span></a></div></>}
        {route.view==='projects' && <Projects selectedId={route.selected}/>}
        {route.view==='skills' && <Skills/>}
        {route.view==='reading-notes' && <ReadingNotes/>}
        {route.view==='contact' && <Contact/>}
      </div>
      <Privacy/>
      <footer className="archive-footer"><span>© {new Date().getFullYear()} Syeda Zaidi</span><span>Edinburgh / Portfolio</span></footer>
    </main>
  </div>;
}
