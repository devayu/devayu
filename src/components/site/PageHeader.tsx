import Highlight from "../Highlight";
import WaterRule from "../water/WaterRule";

// The head of every inner page: the page's number (shared with the nav), its
// title in the display size, and an optional first-person intro. The title
// rises from its hairline once, like every heading on the site. The section ends on the water line.
export default function PageHeader({
  n,
  title,
  intro,
  children,
  rule = true,
}: {
  n: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
  /** The tide line under the head. Off where a sea starts right below (its shore is the line). */
  rule?: boolean;
}) {
  const paragraphs = intro ? intro.split(/\n\n+/) : [];
  return (
    <header className="page-head">
      <p className="page-head-n" aria-hidden>
        {n}
      </p>
      <h1 className="page-head-title">
        <span className="rise">
          <span>{title}</span>
        </span>
      </h1>
      {paragraphs.map((p, i) => (
        <p key={i} className="page-head-intro">
          <Highlight text={p} />
        </p>
      ))}
      {children}
      {rule ? <WaterRule /> : null}
    </header>
  );
}
