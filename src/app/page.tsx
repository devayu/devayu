import Hero from "@/components/home/Hero";
import ContactCard from "@/components/site/ContactCard";
import WorkTable from "@/components/site/WorkTable";
import { home } from "@/content/home";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />

      <section className="band" aria-labelledby="work-h" data-rise-scope>
        <div className="band-head">
          <h2 id="work-h" className="band-title">
            <span className="rise">
              <span>{home.workHeading}</span>
            </span>
          </h2>
          <Link href="/work" className="band-link">
            {home.allWork} ({projects.length})
          </Link>
        </div>
        <WorkTable projects={projects} />
      </section>

      <ContactCard />
    </main>
  );
}
