import CopyEmail from "@/components/site/CopyEmail";
import PageHeader from "@/components/site/PageHeader";
import { contactPage } from "@/content/contact";
import { contactCard } from "@/content/site";
import { personalInfo, socialLinks } from "@/data/personal";
import { workExperience } from "@/data/work";
import Channels from "./Channels";
import "./contact.css";
import SignalButton from "@/components/glass/SignalButton";

const link = (name: string) => socialLinks.find((s) => s.name === name);

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 16 16" className="btn-arrow">
    <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

// /contact: two doors (hiring, a project), then every channel as a tide table
// floating on still water, closed by the location line and the live clock.
export default function ContactView() {
  const { hiring, project, newTab } = contactPage;
  const now = workExperience.find((w) => w.to === null);
  const linkedin = link("LinkedIn");
  const github = link("GitHub");

  return (
    <>
      <PageHeader n={contactPage.n} title={contactPage.title} intro={contactPage.intro} />

      <div className="contact-doors">
        <section className="door" aria-labelledby="door-hiring" data-rise-scope>
          <div className="door-top">
            <header className="door-head">
              <p className="door-n" aria-hidden>
                {hiring.n}
              </p>
              <h2 id="door-hiring" className="door-title">
                <span className="rise">
                  <span>{hiring.heading}</span>
                </span>
              </h2>
            </header>
            <p className="door-body">{hiring.body}</p>
          </div>
          <dl className="door-rows">
            {now ? (
              <div className="door-row">
                <dt>{hiring.nowLabel}</dt>
                <dd className="door-fact">
                  {now.role} {hiring.nowAt} <strong>{now.company}</strong>, {hiring.nowSince} {now.from}
                </dd>
              </div>
            ) : null}
            {linkedin ? (
              <div className="door-row">
                <dt>{hiring.historyLabel}</dt>
                <dd>
                  <a className="door-link" href={linkedin.url} target="_blank" rel="noreferrer">
                    {hiring.historyLink}
                    <Arrow />
                    <span className="sr-only">{newTab}</span>
                  </a>
                </dd>
              </div>
            ) : null}
            <div className="door-row">
              <dt>{hiring.emailLabel}</dt>
              <dd>
                <CopyEmail className="door-email" />
              </dd>
            </div>
          </dl>
        </section>

        <section className="door" aria-labelledby="door-project" data-rise-scope>
          <div className="door-top">
            <header className="door-head">
              <p className="door-n" aria-hidden>
                {project.n}
              </p>
              <h2 id="door-project" className="door-title">
                <span className="rise">
                  <span>{project.heading}</span>
                </span>
              </h2>
            </header>
            <p className="door-body">{project.body}</p>
          </div>
          <dl className="door-rows">
            <div className="door-row">
              <dt>{project.callLabel}</dt>
              <dd>
                <SignalButton href={personalInfo.calendarLink} className="door-book">
                  {contactCard.book}
                  <span className="sr-only">{newTab}</span>
                </SignalButton>
              </dd>
            </div>
            <div className="door-row">
              <dt>{project.emailLabel}</dt>
              <dd>
                <CopyEmail className="door-email" />
              </dd>
            </div>
            {github ? (
              <div className="door-row">
                <dt>{project.codeLabel}</dt>
                <dd>
                  <a className="door-link" href={github.url} target="_blank" rel="noreferrer">
                    {project.codeLink}
                    <Arrow />
                    <span className="sr-only">{newTab}</span>
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </section>
      </div>

      <Channels />
    </>
  );
}
