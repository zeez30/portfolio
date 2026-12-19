import { readingNotes } from '../data/reading';

export default function ReadingNotes() {
  return (
    <section id="reading-notes" className="page-grid" aria-labelledby="reading-heading">
      <div className="section-space editorial-grid border-t border-border">
        <div className="min-w-0">
          <h2 id="reading-heading" className="section-heading">Reading Notes</h2>
          <p className="mt-4 text-textsecondary">
            Currently reading <cite>The Haunting of Hill House</cite> by Shirley Jackson.
          </p>
        </div>
        <div className="w-full max-w-[72ch] border-b border-border">
          {readingNotes.map(({ title, author, spoilers, paragraphs }) => (
            <details key={title} className="group border-t border-border">
              <summary className="flex list-none items-center justify-between gap-4 py-5 cursor-pointer [&::-webkit-details-marker]:hidden">
                <span>
                  <cite className="block italic font-editorial text-xl md:text-2xl">{title}</cite>
                  <span className="block mt-1 font-mono text-sm text-textsecondary">
                    {author}{spoilers ? ' · Contains spoilers' : ''}
                  </span>
                </span>
                <span aria-hidden="true" className="text-accent">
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
