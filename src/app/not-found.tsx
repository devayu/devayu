import SiteShell from "@/components/site/SiteShell";
import Link from "next/link";

export default function NotFound() {
  return (
    <SiteShell>
    <main id="main" tabIndex={-1} className="page-head" style={{ minHeight: "60svh" }}>
      <p className="page-head-n" aria-hidden>
        404
      </p>
      <div>
        <h1 className="page-head-title">Nothing charted here.</h1>
        <p className="page-head-intro">
          This page isn&apos;t in the table. <Link href="/">Back to the start</Link>, or{" "}
          <Link href="/work">see the work</Link>.
        </p>
      </div>
    </main>
    </SiteShell>
  );
}
