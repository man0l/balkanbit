import Link from "next/link";
import { Diamond } from "@/components";

export const EMAIL = "manol@balkanbit.app";

const PAGES = [
  { href: "/boba-night/privacy-policy", label: "Privacy Policy" },
  { href: "/boba-night/terms", label: "Terms of Use" },
  { href: "/boba-night/support", label: "Support" },
];

const linkClass = "text-accent hover:text-accent-link-hover hover:underline";

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function MailLink() {
  return <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>;
}

export function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="text-text-1">{children}</strong>;
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2">{children}</ul>;
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-h3 font-semibold text-text-1 mb-4">{title}</h2>
      <div className="space-y-4 text-body text-text-3">{children}</div>
    </section>
  );
}

/* Shared frame for Boba Night's privacy, terms and support pages */
export function LegalPage({
  path,
  tag,
  title,
  note,
  children,
}: {
  path: string;
  tag: string;
  title: string;
  note: string;
  children: React.ReactNode;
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
        <p className="text-label font-semibold uppercase tracking-[0.08em] text-accent mb-4">
          Boba Night
        </p>
        <h1 className="text-h2 md:text-h1 font-bold text-text-1 mb-3">{title}</h1>
        <p className="text-small text-text-3 mb-12">{note}</p>

        {children}

        <footer className="pt-8 border-t border-border text-small text-text-3">
          <p>
            &ldquo;Pazaruvai Umno&rdquo; EOOD · UIC 206373314 · Sofia, Bulgaria
            {PAGES.filter((p) => p.href !== path).map((p) => (
              <span key={p.href}>
                {" · "}
                <TextLink href={p.href}>{p.label}</TextLink>
              </span>
            ))}
          </p>
        </footer>
      </article>
    </main>
  );
}
