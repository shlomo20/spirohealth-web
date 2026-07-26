import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms governing use of spirohealth.org.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms">
      <section>
        <h2>About this site</h2>
        <p>
          This site describes software used by [[LEGAL_ENTITY_NAME]]. It is
          informational. Nothing on it is an offer of service, and access to the
          application it describes is granted by invitation only.
        </p>
      </section>

      <section>
        <h2>Not medical advice</h2>
        <p>
          Spiro Health is clinical record-keeping software. Neither this site nor
          the application provides medical advice, diagnosis or treatment
          recommendations. AI-generated extractions and flags within the
          application are drafts presented for clinician review, and clinical
          decisions remain the responsibility of the treating clinician.
        </p>
      </section>

      <section>
        <h2>Acceptable use of the application</h2>
        <p>
          [[ACCEPTABLE_USE_TERMS]] — account holders&apos; obligations, the
          prohibition on credential sharing, and the consequences of misuse
          belong here.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>[[GOVERNING_LAW]].</p>
      </section>
    </LegalPage>
  );
}
