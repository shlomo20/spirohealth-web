import { LogoReversed } from "./brand";
import { Container } from "./ui";
import { cta, footer, nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-sage">
      <Container>
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
          {/* Brand */}
          <div>
            <LogoReversed width={140} className="h-11 w-auto" />
            <p className="mt-6 max-w-sm leading-relaxed text-sage/85">
              {footer.blurb}
            </p>
            <p className="mt-6 text-sm text-sage/75">{cta.noteShort}</p>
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
        </div>

        {/* Disclaimer */}
        <p className="max-w-3xl border-t border-white/10 pt-8 text-xs leading-relaxed text-sage/75">
          {footer.disclaimer}
        </p>

        {/* Base line */}
        <div className="flex flex-col gap-4 py-8 text-xs text-sage/75 sm:flex-row sm:items-center sm:justify-between">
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
