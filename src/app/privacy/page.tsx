import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Spiro Health handles information collected through spirohealth.org.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy">
      <section>
        <h2>What this site collects</h2>
        <p>
          This marketing site has no accounts, no forms and no analytics
          tracking. It does not set cookies. Fonts are self-hosted, so viewing
          this page does not send a request to any third party.
        </p>
      </section>

      <section>
        <h2>The application is separate</h2>
        <p>
          The patient-management application and patient portal live at a
          different address and are reachable only by invited users. Information
          handled there — including protected health information — is governed by
          the practice&apos;s own privacy practices, not by this page.
        </p>
      </section>

      <section>
        <h2>Notice of Privacy Practices</h2>
        <p>
          [[NPP_REFERENCE]] — the practice&apos;s HIPAA Notice of Privacy
          Practices, describing how medical information is used and disclosed and
          the rights patients have over it, belongs here or at a link from here.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about privacy should go to the practice at
          [[PRACTICE_EMAIL]] or [[PRACTICE_PHONE]].
        </p>
      </section>
    </LegalPage>
  );
}
