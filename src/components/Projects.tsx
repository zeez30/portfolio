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
  const status = project.status === 'in-progress' ? 'IN PROGRESS' : project.status === 'private' ? 'PRIVATE' : project.status === 'live' ? 'LIVE' : 'PORTFOLIO';
  const [lead, ...rest] = project.reflections;
  const featured = project.status === 'in-progress';
  return (
    <article className={featured ? 'project featured-project' : 'project'} aria-labelledby={`project-${project.id}`}>
      <div className="card-top"><span className="archive-number">{String(index + 1).padStart(2, '0')}</span><span className="project-status">{status}</span></div>
      <div className="project-body">
        <div className="project-kicker">{featured ? 'CURRENT PROJECT' : 'CASE STUDY'} / {project.subtitle}</div>
        <h3 id={`project-${project.id}`}>{project.title}</h3>
        {lead && <div className="project-lead"><h4>{lead.label}</h4><p>{lead.text}</p></div>}
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {rest.length > 0 && <details>
          <summary>Project reflections <span aria-hidden="true" className="plus" /></summary>
          <div className="reflection">
            {rest.map(({label,text}) => (
              <div key={label || text}>{label && <h4>{label}</h4>}<p>{text}</p></div>
            ))}
          </div>
        </details>}
        <div className="project-links">
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">{(project.liveLabel ?? 'Live site').replace(' ↗','')} <span aria-hidden="true">↗</span></a>}
          {project.status === 'private' && <span>Private repository</span>}
        </div>
      </div>
      {projectScreens[project.id] ? <ProjectScreens screens={projectScreens[project.id]} title={project.title}/> : (
        <div className="project-frame">
          <span className="frame-id" aria-hidden="true">SZ / {String(index+1).padStart(2,'0')}</span><span className="frame-scale" aria-hidden="true" /><span className="frame-reticle" aria-hidden="true" /><span className="project-watermark" aria-hidden="true">{String(index + 1).padStart(2,'0')}</span>
          <img className="concept" alt="" src={`/project-art/${project.id}.svg`} />
          <span className="visual-caption">PROJECT CONCEPT / {String(index + 1).padStart(2,'0')}</span>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const ordered = [...projects].sort((a,b) => Number(b.status === 'in-progress') - Number(a.status === 'in-progress'));
  return (
    <section className="sector archive" id="projects" aria-labelledby="projects-title">
      <div className="section-bar"><div><div className="section-index">02 / WORK</div><h2 id="projects-title">Things I've built<span aria-hidden="true">.</span></h2></div><span className="tiny">Project archive · {String(projects.length).padStart(2,'0')}</span></div>
      <div className="project-grid">{ordered.map((project,index) => <ProjectEntry key={project.id} project={project} index={index} />)}</div>
    </section>
  );
}

