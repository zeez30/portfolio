const workAreas = [
  {
    title: 'Research & design',
    description: 'I use research, wireframes and prototypes to explore ideas, then use feedback to decide what to change.',
  },
  {
    title: 'Project delivery',
    description: 'I work with clients and teammates to define scope, set realistic milestones and explain the trade-offs when plans change.',
  },
  {
    title: 'Development',
    description: 'React and TypeScript for web, Java for Android, and C# with ASP.NET Core for full-stack work. I’ve also used Python for algorithms and SQL for data.',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="page-grid" aria-labelledby="work-heading">
      <div className="section-space border-t border-border">
        <div className="mb-10 md:mb-14 text-center">
          <span className="section-label">03 / How I work</span>
          <h2 id="work-heading" className="section-heading">How I work</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {workAreas.map(({ title, description }) => (
            <div key={title} className="border-t border-border pt-6">
              <h3 className="font-mono font-bold text-base text-accent mb-5">{title}</h3>
              <p className="font-body text-base text-textsecondary leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
