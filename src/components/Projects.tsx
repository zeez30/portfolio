import { projects, type Project } from '../data';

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
      {project.id === 'clearpath' ? (
        <div className="project-frame clear">
          <img alt="Clearpath actual standard and guided reading modes compared" src="/project-art/clearpath.jpg" />
          <span className="visual-caption">ACTUAL INTERFACE / STANDARD + GUIDED</span>
        </div>
      ) : (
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

