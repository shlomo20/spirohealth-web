import { LogoReversed } from "./brand";
import { Container } from "./ui";
import { cta, footer, nav, site } from "@/content/site";

/**
 * Renders a footer value, making unresolved [[PLACEHOLDER]] tokens visually
 * obvious so they can't ship unnoticed.
 */
function Value({ children }: { children: string }) {
  const isPlaceholder = children.startsWith("[[");
  if (isPlaceholder) {
    return (
      <span className="rounded border border-dashed border-sage/50 px-1.5 py-0.5 font-mono text-[0.7rem] text-sage/80">
        {children}
      </span>
    );
  }
  return <>{children}</>;
}

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-sage">
      <Container>
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* Brand */}
          <div>
            <LogoReversed width={140} className="h-11 w-auto" />
            <p className="mt-6 max-w-sm leading-relaxed text-sage/85">
              {footer.blurb}
            </p>
            <p className="mt-6 text-sm text-sage/70">{cta.noteShort}</p>
          </div>

          {/* Sections */}
          <nav aria-label="Footer">
            <h2 className="eyebrow text-sage/75">Site</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sage/90 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={cta.href}
                  className="font-medium text-white transition-colors hover:text-sage"
                >
                  {cta.label}
                </a>
              </li>
            </ul>
          </nav>

          {/* Practice */}
          <div>
            <h2 className="eyebrow text-sage/75">{footer.contact.label}</h2>
            <ul className="mt-5 space-y-3 text-sage/90">
              <li>
                <Value>{footer.contact.phone}</Value>
              </li>
              <li>
                <Value>{footer.contact.email}</Value>
              </li>
              <li className="leading-relaxed">
                <Value>{footer.contact.address}</Value>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="max-w-3xl border-t border-white/10 pt-8 text-xs leading-relaxed text-sage/65">
          {footer.disclaimer}
        </p>

        {/* Base line */}
        <div className="flex flex-col gap-4 py-8 text-xs text-sage/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footer.legal.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <p>
              Designed &amp; built by{" "}
              <a
                href={footer.builder.href}
                className="text-sage underline decoration-sage/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.builder.label}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
