import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { Container, Eyebrow } from "./ui";

/**
 * Shell for the /privacy and /terms stubs. The banner is deliberately loud:
 * this content has not been through legal review and must not ship as-is.
 */
export function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <article className="py-20 sm:py-24">
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="mt-4 text-4xl leading-[1.1] text-charcoal sm:text-5xl">
                {title}
              </h1>

              <div
                role="note"
                className="mt-10 rounded-2xl border border-dashed border-aqua bg-white p-6"
              >
                <p className="font-display text-sm font-semibold text-charcoal">
                  Placeholder — needs legal review before launch
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/72">
                  The text below is a structural outline only. It has not been
                  drafted or reviewed by a lawyer, and it must be replaced with
                  reviewed language that reflects the practice&apos;s actual
                  data-handling and its obligations under HIPAA and applicable
                  state law.
                </p>
              </div>

              <div className="mt-12 space-y-8 leading-relaxed text-charcoal/72 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-charcoal [&_p]:mt-3">
                {children}
              </div>
            </div>
          </Container>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
