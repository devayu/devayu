import AiBand from "@/components/home/AiBand";
import Hero from "@/components/home/Hero";
import CategoryPools from "@/components/site/CategoryPools";
import ContactCard from "@/components/site/ContactCard";
import { home } from "@/content/home";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
            {home.allWork}
          </Link>
        </div>
        <CategoryPools />
      </section>

      <AiBand />

      <ContactCard />
    </main>
  );
}
