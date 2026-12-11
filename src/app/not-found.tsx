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
