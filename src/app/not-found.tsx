import SiteShell from "@/components/site/SiteShell";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found on Ayush Maurya's portfolio.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <main id="main" tabIndex={-1} className="page-head" style={{ minHeight: "60svh" }}>
        <p className="page-head-n" aria-hidden>
          404
        </p>
        <div>
          <h1 className="page-head-title">Looks like you drifted off.</h1>
          <p className="page-head-intro">
            There&apos;s nothing at this address, <em className="voice">probably my fault.</em> You can{" "}
            <Link href="/">head back home</Link>, or <Link href="/work">browse my work</Link>.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
