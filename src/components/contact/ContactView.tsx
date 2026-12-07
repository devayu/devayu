import CopyEmail from "@/components/site/CopyEmail";
import PageHeader from "@/components/site/PageHeader";
import { contactPage } from "@/content/contact";
import { contactCard } from "@/content/site";
import { personalInfo } from "@/data/personal";
import { workExperience } from "@/data/work";
import Channels from "./Channels";
import "./contact.css";
import SignalButton from "@/components/glass/SignalButton";

// /contact: the intro (with where I am now) and the two ways to reach me first, Book a call and
// the email, then every channel as a tide table floating on still water, closed by the location
// line and the live clock. Each way to reach me appears once.
export default function ContactView() {
  const now = workExperience.find((w) => w.to === null);
  const intro = now ? `${contactPage.intro} ${contactPage.now(now.company)}` : contactPage.intro;

  return (
    <>
      {/* the channels' sea starts right below: its shore is the divider, not a second line */}
      <PageHeader n={contactPage.n} title={contactPage.title} intro={intro} rule={false}>
        <div className="contact-actions">
          <SignalButton href={personalInfo.calendarLink} className="contact-book">
            {contactCard.book}
            <span className="sr-only">{contactPage.newTab}</span>
          </SignalButton>
          <CopyEmail className="contact-email" />
        </div>
      </PageHeader>
      <Channels />
    </>
  );
}
