import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ClosingCta,
  Features,
  ForPatients,
  Hero,
  HowItWorks,
  Principles,
  Problem,
  Security,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Principles />
        <HowItWorks />
        <Features />
        <ForPatients />
        <Security />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
