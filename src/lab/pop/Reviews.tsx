import CanArt from "./Can";
import { flavourById, PRESS, RATING, REVIEWS } from "./content";

// What people say, as a real drinks site shows it: the score and the count, three reviews, and a
// row of press quotes. Each review is a postcard pinned up beside the can it's about. The people
// and the papers are as made up as the soda.

export default function Reviews() {
  return (
    <section id="reviews" className="pp-reviews" aria-labelledby="pp-rev-h">
      <div className="pp-reviews-head">
        <h2 id="pp-rev-h" className="pp-print pp-h2" data-pull data-text="Fans say.">
          <span className="pp-print-ink">Fans say.</span>
        </h2>
        <p className="pp-reviews-score">
          <span className="pp-stars" aria-hidden>
            ★★★★★
          </span>
          <strong>{RATING.score} out of 5</strong>
          <span>from {RATING.count} reviews</span>
        </p>
      </div>

      <ul className="pp-cards">
        {REVIEWS.map((r, i) => {
          const f = flavourById(r.flavour);
          return (
            <li key={r.name} className="pp-card" style={{ ["--i" as string]: i, ["--c" as string]: f.combo[0] }}>
              <span className="pp-card-can">
                <CanArt flavour={f} size="mini" />
              </span>
              <p className="pp-card-stars" aria-label={`${r.stars} out of 5 stars`}>
                {"★".repeat(r.stars)}
                <span className="pp-card-off">{"★".repeat(5 - r.stars)}</span>
              </p>
              <blockquote className="pp-card-text">
                <p>{r.text}</p>
              </blockquote>
              <p className="pp-card-who">
                {r.name} · <span>bought {f.name}</span>
              </p>
            </li>
          );
        })}
      </ul>

      <ul className="pp-press" aria-label="In the papers">
        {PRESS.map((p) => (
          <li key={p.paper}>
            <q>{p.quote}</q>
            <span className="pp-press-paper">{p.paper}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
