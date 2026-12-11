import Highlight from "@/components/Highlight";
import PageHeader from "@/components/site/PageHeader";
import WorkTable from "@/components/site/WorkTable";
import { categories, inCategory, type Category } from "@/data/projects";
import Link from "next/link";
import "./work.css";

// One kind of work on its own page: its projects as the full table, then the way to the others.
export default function CategoryView({ category: c }: { category: Category }) {
  const others = categories.filter((o) => o.id !== c.id);
  const n = String(categories.findIndex((o) => o.id === c.id) + 1).padStart(2, "0");
  return (
    <>
      <PageHeader n={n} title={c.label} intro={c.intro} />
      <section className="band work-band work-projects" aria-label={c.label}>
        <WorkTable projects={inCategory(c.id)} />
      </section>
      <nav className="band work-band work-others" aria-label="Other work">
        <div className="band-head">
          <p className="label">Also</p>
          <Link href="/work" className="band-link">
            All work
          </Link>
        </div>
        <ul className="work-others-list">
          {others.map((o) => (
            <li key={o.id}>
              <Link href={`/work/${o.slug}`} className="work-others-link">
                <span className="work-others-name">{o.label}</span>
                <span className="work-others-line">
                  <Highlight text={o.line} />
                </span>
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
