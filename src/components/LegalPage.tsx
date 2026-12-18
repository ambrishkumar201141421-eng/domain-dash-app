import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, FileText, GraduationCap, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const pages = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms-of-service", label: "Terms of Service" },
  { to: "/community-guidelines", label: "Community Guidelines" },
  { to: "/contact", label: "Contact Us" },
] as const;
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-7">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
export function LegalPage({
  title,
  summary,
  draft = true,
  children,
}: {
  title: string;
  summary: string;
  draft?: boolean;
  children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="campus-landing min-h-dvh" data-testid={ready ? "legal-ready" : "legal-loading"}>
      <header className="landing-header">
        <div className="landing-container flex min-h-20 items-center justify-between gap-3">
          <Link
            to="/welcome"
            aria-label="Campus Hustle welcome"
            className="inline-flex items-center gap-2.5"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-display text-base font-bold">
              Campus <span className="text-primary">Hustle</span>
            </span>
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="landing-container py-10 sm:py-16">
        <Link
          to="/welcome"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to Campus Hustle
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <aside>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <ShieldCheck className="size-4" />
              Trust & community
            </p>
            <nav aria-label="Legal pages" className="mt-5 flex flex-wrap gap-2 lg:flex-col">
              {pages.map((page) => (
                <Link
                  key={page.to}
                  to={page.to}
                  className="rounded-lg border border-border px-3 py-3 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-primary"
                  activeProps={{ className: "bg-primary/10 !text-primary !border-primary/30" }}
                >
                  {page.label}
                </Link>
              ))}
            </nav>
            <p className="mt-5 hidden text-xs leading-6 text-muted-foreground lg:block">
              One Campus.
              <br />
              Endless Connections.
            </p>
          </aside>
          <article className="min-w-0 max-w-3xl">
            <p className="landing-kicker">CAMPUS HUSTLE · INDIA</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-base leading-7 text-muted-foreground">{summary}</p>
            <p className="mt-4 text-xs text-muted-foreground">
              {draft ? "Draft prepared" : "Last updated"}: 18 December 2026
            </p>
            {draft && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-energy/30 bg-energy/5 p-4">
                <FileText className="mt-0.5 size-5 shrink-0 text-energy" />
                <p className="text-xs leading-6 text-muted-foreground">
                  <strong className="text-foreground">Draft for owner and legal review.</strong>{" "}
                  This text is not a claim of legal compliance or a final approved policy. Operator
                  details, official contact channels, retention periods and the privacy-request
                  process still need confirmation before adoption.
                </p>
              </div>
            )}
            <div className="mt-8 space-y-8">{children}</div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <Link
                to="/welcome"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
              >
                Explore Campus Hustle <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-primary"
              >
                Contact details
              </Link>
            </div>
          </article>
        </div>
      </main>
      <footer className="border-t border-border">
        <div className="landing-container flex flex-col justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Campus Hustle. All rights reserved.</p>
          <p>One Campus. Endless Connections.</p>
        </div>
      </footer>
    </div>
  );
}
