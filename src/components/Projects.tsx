import { useState } from 'react';
import { projects, type Project } from '../data';

type AppScreenshot = { src: string; label: string; alt: string };
const projectScreens: Record<string, AppScreenshot[]> = {
  'maths-practice': [
    {src:'/project-art/screens/zaidi-maths-home.webp',label:'Welcome screen',alt:'Actual Zaidi Maths welcome screen, showing the teal maths-symbol graphic and start practising button.'},
    {src:'/project-art/screens/zaidi-maths-worked.webp',label:'Worked question',alt:'Actual Zaidi Maths area question with an illustrative submitted answer of 593, a labelled diagram, worked steps and the correct answer of 592 square centimetres.'},
  ],
  'cue': [
    {src:'/project-art/screens/cue-overview.webp',label:'App overview',alt:'Three actual Cue Android screens from a clean demonstration: dashboard, hunger check-in and Insights.'},
    {src:'/project-art/screens/cue-welcome.webp',label:'Welcome',alt:'Actual Cue onboarding welcome screen explaining the intuitive eating approach.'},
    {src:'/project-art/screens/cue-dashboard.webp',label:'Dashboard',alt:'Actual Cue dashboard with a demonstration entry, affirmation, quick actions and navigation.'},
    {src:'/project-art/screens/cue-check-in.webp',label:'Hunger check-in',alt:'Actual Cue hunger check-in screen with an illustrative hunger rating, not personal health data.'},
    {src:'/project-art/screens/cue-meal.webp',label:'Meal log',alt:'Actual Cue meal logging screen containing a fictional blueberry pancakes example.'},
    {src:'/project-art/screens/cue-journal.webp',label:'Body journal',alt:'Actual Cue body journal screen with blank fields and built-in example prompts.'},
    {src:'/project-art/screens/cue-insights.webp',label:'Insights',alt:'Actual Cue Insights charts generated from fictional demo check-in and meal data.'},
  ],
  'sudoku': [
    {src:'/project-art/screens/sudoku-game.webp',label:'Puzzle gameplay',alt:'Actual Sudoku puzzle interface with the amber logic grid, Easy mode untimed, game setup, number pad and pencil marks in the selected cell.'},
  ],
  'clearpath': [
    {src:'/project-art/clearpath.jpg',label:'Standard and guided reading',alt:'Clearpath’s actual standard and guided reading modes compared.'},
  ],
  'image-analysis': [
    {src:'/project-art/screens/image-analysis-calibration-1440.webp',label:'Synthetic calibration sample',alt:'Actual Image Analysis Platform calibration interface with a labelled synthetic grain sample, a 100 micrometre scale, two measurement lines and an ellipse.'},
  ],
  'cpp': [
    {src:'/project-art/screens/centre-for-public-perception.webp',label:'Study landing page',alt:'Actual Centre for Public Perception mock-research study landing page.'},
    {src:'/project-art/screens/centre-for-public-perception-survey.webp',label:'Survey question',alt:'Actual Centre for Public Perception satirical survey question: Do you think Fatima is funny?'},
  ],
};
function ProjectScreens({ screens, title }: { screens: AppScreenshot[]; title:string }) {
  const [active,setActive]=useState(0);
  const selected=screens[active];
  return <figure className="project-frame actual" aria-label={title+' interface screenshots'}>
    <a className="screenshot-link" href={selected.src} target="_blank" rel="noopener noreferrer" aria-label={'Open full-size '+title+' screenshot: '+selected.label}>
      <img src={selected.src} alt={selected.alt}/>
      <span className="screenshot-open" aria-hidden="true">View full size ↗</span>
    </a>
    <figcaption className="screenshot-caption">
      <span className="actual-label">Actual interface</span>
      {screens.length>1 ? <div className="screenshot-tabs" aria-label="Choose screenshot">{screens.map((shot,index)=><button type="button" aria-pressed={index===active} onClick={()=>setActive(index)} key={shot.src}>{shot.label}</button>)}</div> : <span className="screenshot-description">{selected.label}</span>}
    </figcaption>
  </figure>;
}

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const status = project.status === 'in-progress' ? 'In progress' : project.status === 'private' ? 'Private' : project.status === 'live' ? 'Live' : 'Portfolio';
  return <article className="dossier" aria-labelledby={`project-${project.id}`}>
    <div className="dossier-head"><span>RECORD {String(index+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span><span className="dossier-status">{status}</span></div>
    <div className="dossier-title"><div className="project-kicker">{project.subtitle}</div><h3 id={`project-${project.id}`}>{project.title}<span aria-hidden="true">.</span></h3><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
    {projectScreens[project.id] ? <ProjectScreens key={project.id} screens={projectScreens[project.id]} title={project.title}/> : <div className="project-frame dossier-concept"><span className="frame-id" aria-hidden="true">SZ / {String(index+1).padStart(2,'0')}</span><span className="frame-scale" aria-hidden="true"/><img className="concept" src={`/project-art/${project.id}.svg`} alt=""/><span className="visual-caption">Project concept</span></div>}
    <div className="dossier-reflections">
      <div className="dossier-subhead"><span>PROJECT REFLECTIONS</span><span>{String(project.reflections.length).padStart(2,'0')} NOTES</span></div>
      {project.reflections.map(({label,text},i)=><div className="dossier-reflection" key={label||text}><span className="note-index" aria-hidden="true">0{i+1}</span><div>{label&&<h4>{label}</h4>}<p>{text}</p></div></div>)}
    </div>
    <div className="project-links dossier-links">
      {project.github&&<a className="btn" href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
      {project.live&&<a className="btn primary" href={project.live} target="_blank" rel="noopener noreferrer">{project.liveLabel??'Live site ↗'}</a>}
      {project.status==='private'&&<span>Private repository</span>}
    </div>
  </article>
}
export default function Projects({selectedId}:{selectedId:string}) {
  const ordered=[...projects].sort((a,b)=>Number(b.status==='in-progress')-Number(a.status==='in-progress'));
  const current=ordered.findIndex(p=>p.id===selectedId);
  const index=current<0?0:current;
  return <section id="projects" className="sector work-archive" aria-labelledby="projects-title">
    <div className="section-bar"><div><div className="section-index">01 / WORK ARCHIVE</div><h2 id="projects-title">Project records<span aria-hidden="true">.</span></h2></div><span className="tiny">Select a record · {String(ordered.length).padStart(2,'0')} available</span></div>
    <div className="dossier-grid">
      <nav className="record-index" aria-label="Choose a project">
        <div className="record-index-head"><span>RECORD INDEX</span><span>07</span></div>
        {ordered.map((project,i)=><a className="record-link" key={project.id} href={`#project-${project.id}`} aria-current={i===index?'page':undefined}><span className="record-num">{String(i+1).padStart(2,'0')}</span><span><strong>{project.title}</strong><small>{project.status==='in-progress'?'CURRENT PROJECT':project.status==='private'?'PRIVATE PROJECT':project.status==='live'?'LIVE PROJECT':'CASE STUDY'}</small></span><span aria-hidden="true" className="record-arrow">↗</span></a>)}
      </nav>
      <ProjectEntry key={ordered[index].id} project={ordered[index]} index={index}/>
    </div>
  </section>;
}
