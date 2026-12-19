import { readingNotes } from '../data/reading';

export default function ReadingNotes() {
  return (
    <section id="reading-notes" className="page-grid" aria-labelledby="reading-heading">
      <div className="section-space border-t border-border">
        <div className="text-center mb-10">
          <span className="section-label">04 / Reading Notes</span>
          <h2 id="reading-heading" className="section-heading">Reading Notes</h2>
          <p className="mt-4 text-textsecondary">
            Currently reading <cite>The Haunting of Hill House</cite> by Shirley Jackson.
          </p>
        </div>
        <div className="max-w-[72ch] mx-auto border-b border-border">
          {readingNotes.map(({ title, author, spoilers, paragraphs }) => (
            <details key={title} className="group border-t border-border">
              <summary className="flex list-none items-center justify-between gap-4 py-5 cursor-pointer [&::-webkit-details-marker]:hidden">
                <span>
                  <cite className="block not-italic font-editorial text-xl md:text-2xl">{title}</cite>
                  <span className="block mt-1 font-mono text-sm text-textsecondary">
                    {author}{spoilers ? ' · Contains spoilers' : ''}
                  </span>
                </span>
                <span aria-hidden="true">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <div className="pb-6 space-y-4 text-textsecondary text-base md:text-lg leading-relaxed">
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
