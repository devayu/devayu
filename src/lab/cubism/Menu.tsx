import { menu } from "./content";

// The menu, pasted up papier-collé: every part cut from its own material (newsprint for coffee,
// faux bois for wine, oilcloth for food, wallpaper after midnight) and drawn over in charcoal.
// Pointing at a card refracts it: its planes slip a few pixels apart, like a view changing.

export default function Menu() {
  return (
    <section id="menu" className="tc-menu" data-reveal aria-labelledby="tc-menu-h">
      <div className="tc-head">
        <h2 id="tc-menu-h" className="tc-h2">
          la carte
        </h2>
        <p className="tc-intro">Coffee from seven, wine from noon, onion soup for the musicians after midnight.</p>
      </div>
      <div className="tc-cards">
        {menu.map((m, i) => (
          <section key={m.id} id={`menu-${m.id}`} className={`tc-card tc-mat-${m.material}`} style={{ ["--r" as string]: `${[-2, 1.5, -1, 2][i]}deg`, ["--i" as string]: i }} aria-labelledby={`tc-menu-${m.id}`}>
            <span className="tc-card-shadow" aria-hidden />
            <h3 id={`tc-menu-${m.id}`} className="tc-card-title">
              {m.title}
            </h3>
            <ul>
              {m.items.map(([name, line, price]) => (
                <li key={name}>
                  <span className="tc-item-name">{name}</span>
                  <span className="tc-item-dots" aria-hidden />
                  <span className="tc-item-price">{price}</span>
                  <span className="tc-item-line">{line}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
