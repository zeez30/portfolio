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
          I’m in my final year of Software Engineering at Edinburgh Napier. I’ve worked on everything from an Android app that leaves calorie counts out on purpose to a prototype for finding engineering documents. Those projects were very different, but both made me ask what someone is trying to do and what’s making it harder than it needs to be.
        </p>
        <p>
          I tutor maths alongside uni, so I spend a lot of time finding the step where someone got stuck. That’s a useful habit when I’m looking at software, too.
        </p>
      </div>
      </div>
    </section>
  );
}
