import { projects, type Project } from '../data';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const status = project.status === 'in-progress' ? 'IN PROGRESS' : project.status === 'private' ? 'PRIVATE' : project.status === 'live' ? 'LIVE' : 'PORTFOLIO';
  return (
    <article className={project.status === 'in-progress' ? 'project featured-project' : 'project'}>
      <div className="card-top"><span>PROJECT / {String(index + 1).padStart(2, '0')}</span><span>{status}</span></div>
      {project.id === 'clearpath' ? (
        <div className="project-frame clear">
          <img alt="Clearpath actual standard and guided reading modes compared" src="/project-art/clearpath.jpg" />
          <span className="visual-caption">ACTUAL INTERFACE / STANDARD + GUIDED</span>
        </div>
      ) : (
        <div className="project-frame">
          <img className="concept" alt="" src={`/project-art/${project.id}.svg`} />
          <span className="visual-caption">PROJECT CONCEPT</span>
        </div>
      )}
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="subtitle">{project.subtitle}</p>
        {project.status === 'in-progress' && <p className="featured-reason">{project.reflections[0].text}</p>}
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <details>
          <summary>Project reflections <span aria-hidden="true" className="plus" /></summary>
          <div className="reflection">
            {(project.status === 'in-progress' ? project.reflections.slice(1) : project.reflections).map(({label,text}) => (
              <div key={label || text}>{label && <h4>{label}</h4>}<p>{text}</p></div>
            ))}
          </div>
        </details>
        <div className="project-links">
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">{(project.liveLabel ?? 'Live site').replace(' ↗','')}</a>}
          {project.status === 'private' && <span>Private repository</span>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const ordered = [...projects].sort((a,b) => Number(b.status === 'in-progress') - Number(a.status === 'in-progress'));
  return (
    <section className="sector" id="projects" aria-labelledby="projects-title">
      <div className="section-bar"><h2 id="projects-title">Things I've built</h2><span className="tiny">Project archive · {String(projects.length).padStart(2,'0')}</span></div>
      <div className="project-grid">{ordered.map((project,index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
    </section>
  );
}
