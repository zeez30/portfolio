export default function About() {
  return (
    <section id="about" className="page-grid">
      <div className="section-space border-t border-border flex flex-col gap-10">
      <div className="text-center">
      <span className="section-label">
        01 / About
      </span>
      <h2 className="section-heading">
        About
      </h2>
      </div>
      <div className="w-full max-w-[62ch] mx-auto text-left text-textsecondary text-base md:text-lg leading-relaxed space-y-6">
        <p>
          I tend to turn small inconveniences into side projects. I like figuring out what makes something awkward to use and trying a different approach. That’s what draws me to front-end development and UI/UX design.
        </p>
        <p>
          Outside uni, I tutor maths. In my free time, I’m usually reading or ice skating, and I dabble in games and writing too.
        </p>
      </div>
      </div>
    </section>
  );
}
