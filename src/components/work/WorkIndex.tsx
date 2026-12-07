import PageHeader from "@/components/site/PageHeader";
import WorkTable from "@/components/site/WorkTable";
import { workPage } from "@/content/work";
import { projects } from "@/data/projects";
import Link from "next/link";
import JobsTable from "./JobsTable";
import "./work.css";

// /work: the full table. The projects first, as the home page's rows with every
// entry; under them, quieter, the employment record, numbered on from the
// projects so every exit on the sheet has its own number.
export default function WorkIndex() {
  return (
    <>
      <PageHeader n={workPage.n} title={workPage.title} intro={workPage.intro} />

      <section className="band work-band work-projects" aria-labelledby="projects-h">
        <h2 id="projects-h" className="sr-only">
          {workPage.projectsHeading}
        </h2>
        <WorkTable projects={projects} />
      </section>

      <section className="band work-band work-jobs-band" aria-labelledby="jobs-h" data-rise-scope>
        <div className="band-head">
          <h2 id="jobs-h" className="band-title work-jobs-title">
            <span className="rise">
              <span>{workPage.jobsHeading}</span>
            </span>
          </h2>
          <Link href="/about" className="band-link">
            {workPage.jobsLink}
          </Link>
        </div>
        <JobsTable start={projects.length + 1} />
      </section>
    </>
  );
}
