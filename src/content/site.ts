/**
 * All site copy lives here. Edit this file to change the words on the page —
 * components read from it and never hard-code prose.
 *
 * House style: no em dashes in visible copy. Use a colon, a comma clause, or a
 * full stop instead.
 */

export const site = {
  name: "Spiro Health",
  /** Display form, for prose. */
  domain: "spirohealth.org",
  /**
   * Canonical origin. Must match the host that actually serves the site: the
   * apex 308-redirects to www, so canonical/OG/sitemap URLs use www. Pointing
   * these at the apex would make every one of them a redirect.
   */
  url: "https://www.spirohealth.org",
  appUrl: "https://app.spirohealth.org",
  tagline: "Complex care, clearly connected.",
  description:
    "A patient-management platform for Lyme disease and complex chronic illness. Practice tools and an invite-only patient portal.",
} as const;

export const nav = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "For patients", href: "#for-patients" },
  { label: "Security", href: "#security" },
] as const;

export const cta = {
  label: "Log in",
  href: site.appUrl,
  /** Shown directly beneath every primary CTA. There is no sign-up. */
  note: "Accounts are created by invitation only. Practice staff are added by an administrator; patients receive a portal invitation from their clinician.",
  noteShort: "By invitation only. There is no public sign-up.",
  patientLink: "Patient portal sign-in",
} as const;

export const hero = {
  eyebrow: "Lyme & complex chronic illness",
  headline: site.tagline,
  lede: "Years of scattered records, from outside labs to old prescriptions to symptoms that only make sense across time, assembled into one clear picture. Practice tools and an invite-only patient portal.",
} as const;

export const problem = {
  eyebrow: "The problem",
  heading: "Chronic illness doesn't fit in a single visit.",
  lede: "Patients arrive after years of specialists, carrying a history that exists but isn't legible. The software they meet was built for something else entirely.",
  points: [
    {
      title: "Years arrive in a binder",
      body: "A decade of outside labs, imaging reports and half-remembered prescriptions, in paper and PDFs from a dozen systems that never spoke to each other.",
    },
    {
      title: "The chart is a stack of snapshots",
      body: "Conventional records are organised around one encounter at a time. They document a visit well and show an illness poorly, because the shape of it lives between the visits.",
    },
    {
      title: "Someone retypes all of it",
      body: "Every outside result and intake sheet gets re-keyed by hand. That time is taken directly out of the appointment, and the transcription is where errors enter.",
    },
  ],
} as const;

export const principles = {
  eyebrow: "What we stand for",
  heading: "Built for the long arc of care.",
  lede: "Five commitments that decide what this software does, and what it refuses to do.",
  items: [
    {
      title: "The whole history, on one screen",
      body: "Symptoms, labs, medications, supplements and visits plotted on a single shared time axis. Patterns, relapses and treatment responses become visible instead of inferred.",
    },
    {
      title: "The record should assemble itself",
      body: "Lab PDFs, outside records, scans and handwritten intake forms are read and turned into structured data. Nobody should be retyping a blood count.",
    },
    {
      title: "AI drafts. The clinician decides",
      body: "Every extraction and every flag is surfaced for human review before it reaches the chart. The software never quietly changes a patient's record, and it does not practise medicine.",
    },
    {
      title: "Patients are participants",
      body: "The portal gives patients their labs, their medications, their care plan, their education materials, and a direct, secure line to the people treating them.",
    },
    {
      title: "Privacy is a design constraint",
      body: "Not a policy page. Files live in private storage that is never publicly addressable, the database is never exposed to the internet, and access is by invitation only.",
    },
  ],
} as const;

export const howItWorks = {
  eyebrow: "How it works",
  heading: "From a stack of paper to a visible history.",
  lede: "Four steps, and a clinician stands in the middle of them.",
  steps: [
    {
      n: "01",
      title: "Records come in",
      body: "Lab PDFs, outside records, photographs and completed paper forms, uploaded at the visit they belong to or in a batch during onboarding.",
    },
    {
      n: "02",
      title: "AI structures them",
      body: "Analytes with their values and reference ranges, medications, symptoms and findings are read out of the document and proposed as structured data.",
    },
    {
      n: "03",
      title: "The clinician reviews",
      body: "Each proposal is shown beside the source document. Accept it, correct it, or reject it. Nothing is written to the chart unread.",
    },
    {
      n: "04",
      title: "The picture becomes visible",
      body: "Everything lands on one shared time axis, and the parts the patient needs are published to their portal.",
    },
  ],
} as const;

export const features = {
  eyebrow: "Features",
  heading: "What the practice actually works in.",
  lede: "One record per patient, with everything that matters to a long case kept in view.",
  groups: [
    {
      title: "Unified patient record",
      body: "One page per patient: overview, visits, notes, medications and allergies, results, care plans, flags, documents and portal. Each is a tab away, and none of it is a separate system.",
      art: "record",
    },
    {
      title: "Trends & timeline",
      body: "Symptom scores and lab analytes overlaid on one normalised axis so different units compare. A longitudinal grid of analyte by date, a calendar of every event, and a Gantt view of which medications were running when.",
      art: "trends",
    },
    {
      title: "AI document extraction",
      body: "Upload a lab PDF, an outside record, a photo or a scanned form. Structured data is proposed, reviewed side by side with the original, and only then committed.",
      art: "extraction",
    },
    {
      title: "Clinical flags",
      body: "A configurable rule engine plus per-visit analysis raises interactions, out-of-range results, worsening trajectories and missed follow-up into one practice-wide inbox that is assignable, resolvable, and quieter over time as dismissals teach it.",
      art: "flags",
    },
    {
      title: "Print & scan forms",
      body: "Build the practice's own intake and follow-up questionnaires, including a per-day grid for week-long symptom tracking. Print them, hand them over, scan them back, and the handwriting becomes data on the chart.",
      art: "forms",
    },
    {
      title: "Care plans",
      body: "Doctor-authored, sectioned treatment plans that print cleanly for the patient to take home and publish straight to their portal.",
      art: "careplans",
    },
    {
      title: "Portal & messaging",
      body: "Threaded messaging between patient and practice, with internal notes staff can attach out of view and triage to route a thread to the right person.",
      art: "messaging",
    },
    {
      title: "Scheduling",
      body: "Day, week and month calendars with appointment status, configurable practice hours and slot lengths, and today's list surfaced on the dashboard.",
      art: "scheduling",
    },
    {
      title: "Roles & audit",
      body: "Admin, doctor, staff and patient roles in a strict hierarchy, admin-only user management, an audit log of record access, forced password change on first login and lockout after repeated failures.",
      art: "roles",
    },
  ],
} as const;

export const forPatients = {
  eyebrow: "For patients",
  heading: "Your history, in your hands.",
  lede: "If you are a patient of the practice, the portal is yours. It holds the same record your clinician is working from, not a summary of it.",
  items: [
    {
      title: "Your results",
      body: "Lab results as they come in, kept in order, with the values that moved shown against the ones that didn't.",
    },
    {
      title: "Your medications",
      body: "What you are taking now and what you have taken before, with the dates, so you never have to reconstruct it from memory in an appointment.",
    },
    {
      title: "Your care plan",
      body: "The plan your doctor wrote for you, in full, available to read at home and to print.",
    },
    {
      title: "Your reading",
      body: "Articles, documents and videos your clinician has chosen specifically for your case, not a generic library.",
    },
    {
      title: "A direct line",
      body: "Secure messages to your care team, kept with the rest of your record instead of scattered across email and voicemail.",
    },
  ],
  access: {
    title: "Getting access",
    body: "Your clinician sends the invitation. There is nothing to sign up for here. If you are a patient of the practice and don't have portal access yet, ask at your next visit or call the office.",
  },
} as const;

export const security = {
  eyebrow: "Security & privacy",
  heading: "Handled like it matters, because it does.",
  lede: "This platform holds real medical records. These are the specific technical measures in place, not a badge and not a promise.",
  items: [
    {
      title: "Files are never publicly addressable",
      body: "Patient documents live in private object storage and are served only through an authenticated route. No public buckets, and no shareable pre-signed links that outlive a session.",
    },
    {
      title: "The database is never exposed",
      body: "Postgres is not reachable from the internet. It accepts connections from the application only, on a private network.",
    },
    {
      title: "Encrypted in transit and at rest",
      body: "HTTPS end to end for every request, and encryption at rest for the database and stored documents.",
    },
    {
      title: "Role-based access",
      body: "Admin, doctor, staff and patient roles in a strict hierarchy. Patients reach their own record and nothing else; user management is admin-only.",
    },
    {
      title: "Access is logged",
      body: "Record access is written to an audit log, so who opened which chart and when is a question with an answer.",
    },
    {
      title: "Accounts are invitation-only",
      body: "There is no public sign-up to attack. Accounts are created deliberately, with a forced password change on first login and lockout after repeated failed attempts.",
    },
  ],
  posture:
    "Spiro Health is built with HIPAA-conscious controls. We describe the measures above rather than display certification badges we don't hold.",
} as const;

export const closing = {
  heading: "Complex care, clearly connected.",
  lede: "The practice's tools and the patient portal live behind one sign-in.",
} as const;

export const footer = {
  blurb:
    "A patient-management platform for Lyme disease and complex chronic illness care.",
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  builder: { label: "10xcore", href: "https://10xcore.com" },
  disclaimer:
    "Spiro Health is clinical record-keeping software. It does not diagnose or treat, and it does not provide medical advice. AI-generated extractions and flags are drafts for clinician review.",
} as const;
