# Spiro Health — public website

Marketing site for **[spirohealth.org](https://spirohealth.org)**.

Explains what Spiro Health stands for and what the product does. The only CTA is **Log in** → [app.spirohealth.org/login](https://app.spirohealth.org/login). Accounts are invite-only (doctor or clinic admin); there is no public signup.

Clinical / PHI app lives in a separate repository and host (`app.spirohealth.org`).

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
npx --yes serve .
```

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect the repo.
3. Build settings: **Framework preset** None · **Build command** empty · **Output directory** `/` (or leave default for static root).
4. After the first deploy, custom domains: `spirohealth.org` and `www.spirohealth.org`.
5. Keep `app.spirohealth.org` pointing at the clinical droplet (DNS-only / grey cloud) — do not route `app` through Pages.

## Builder

Site built by [10xcore.com](https://10xcore.com).
