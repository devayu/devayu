import { FLOORS, TWIST } from "./content";
import Drawing from "./Drawing";
import Plan from "./Plan";

// Sheet A-03: the flat views. The front and the side, drawn straight on with every length, width
// and height and the level marks up the side, and one floor from above.

export default function Views() {
  return (
    <section id="views" className="st-views-sec" data-reveal aria-labelledby="st-views-h">
      <div className="st-head">
        <p className="st-sheetno">sheet A-03</p>
        <h2 id="st-views-h" className="st-h2">
          flat views
        </h2>
        <p className="st-intro">The same building, drawn straight on: from the front, from the side, and one floor from above.</p>
      </div>
      <div className="st-flat">
        <figure className="st-board st-board-plain">
          <Drawing floors={FLOORS} twist={TWIST} yaw={0} pitch={0} labels={false} w={600} h={900} title="The front of the Slow Turn, with its measurements" />
          <figcaption>from the front</figcaption>
        </figure>
        <figure className="st-board st-board-plain">
          <Drawing floors={FLOORS} twist={TWIST} yaw={-90} pitch={0} labels={false} w={600} h={900} title="The side of the Slow Turn, with its measurements" />
          <figcaption>from the side</figcaption>
        </figure>
        <figure className="st-board st-board-plain">
          <Plan use="offices" turn={(TWIST * 10) / FLOORS} label="A typical office floor from above" />
          <figcaption>floor 10, from above</figcaption>
        </figure>
      </div>
    </section>
  );
}
