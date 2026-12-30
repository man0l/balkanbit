import type { ReactNode } from "react";
import Link from "next/link";
import { Diamond } from "@/components";

/* Shared frame for the three Vetonomics pages Apple asks for (privacy, terms,
   support). Same markup as the Axend and Mathly pages. */

const EMAIL = "manol@balkanbit.app";
const linkClass = "text-accent hover:text-accent-link-hover hover:underline";

const pages = [
  { href: "/vetonomics/privacy-policy", label: "Privacy Policy" },
  { href: "/vetonomics/terms", label: "Terms of Use" },
  { href: "/vetonomics/support", label: "Support" },
];

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-h3 font-semibold text-text-1 mb-4">{title}</h2>
      <div className="space-y-4 text-body text-text-3">{children}</div>
    </section>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2">{children}</ul>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="text-text-1">{children}</strong>;
}

export function MailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className={linkClass}>
      {EMAIL}
    </a>
  );
}

export function PageLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

export function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export function LegalPage({
  tag,
  title,
  intro,
  path,
  children,
}: {
  tag: string;
  title: string;
  intro: string;
  path: string;
  children: ReactNode;
}) {
  return (
    <main id="main" className="min-h-screen">
      <header className="border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5 font-extrabold text-lg tracking-tight">
            <Diamond className="bg-accent-brand" />
            BalkanBit
          </Link>
          <span className="text-label font-semibold uppercase tracking-[0.08em] text-accent">{tag}</span>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/portfolio/vetonomics" className="inline-flex items-center gap-4 mb-6 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/portfolio/vetonomics/icon.webp"
            alt=""
            className="w-14 h-14 rounded-[14px] border border-border"
          />
          <span className="text-label font-semibold uppercase tracking-[0.08em] text-accent group-hover:text-accent-link-hover">
            Vetonomics
          </span>
        </Link>
        <h1 className="text-h2 md:text-h1 font-bold text-text-1 mb-3">{title}</h1>
        <p className="text-small text-text-3 mb-12">{intro}</p>

        {children}

        <footer className="pt-8 border-t border-border text-small text-text-3">
          <p>
            &ldquo;Pazaruvai Umno&rdquo; EOOD · UIC 206373314 · Sofia, Bulgaria
            {pages
              .filter((p) => p.href !== path)
              .map((p) => (
                <span key={p.href}>
                  {" "}
                  · <PageLink href={p.href}>{p.label}</PageLink>
                </span>
              ))}
          </p>
        </footer>
      </article>
    </main>
  );
}
