import { currentlyReading, readingRatings } from '../data/reading';

export default function ReadingNotes() {
  return (
    <section className="sector" id="reading-notes" aria-labelledby="reading-title">
      <div className="section-bar"><div><div className="section-index">04 / READING</div><h2 id="reading-title">Reading shelf</h2></div><span className="tiny">Personal interests</span></div>
      <div className="reading-panel">
        <div className="current">
          <span className="tiny">Currently reading</span>
          <h3>{currentlyReading.title}</h3><p>{currentlyReading.author}</p>
        </div>
        <div>
          {readingRatings.map(({ title, author, rating }) => (
            <div key={title} className="book-row">
              <div><h3>{title}</h3><span>{author}</span></div>
              <div className="rating" role="img" aria-label={`${rating} out of five stars`}>
                <span aria-hidden="true" className="stars"><span>★★★★★</span><span className="starfill" style={{ width: `${rating / 5 * 100}%` }}>★★★★★</span></span>
                <span aria-hidden="true" className="score">{rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

