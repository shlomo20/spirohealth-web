# Spiro Health public website

Marketing site for **[spirohealth.org](https://spirohealth.org)**.

Explains what Spiro Health stands for and what the product does. The only CTA is **Log in** at [app.spirohealth.org/login](https://app.spirohealth.org/login). Accounts are invite-only (doctor or clinic admin); there is no public signup.

Clinical / PHI app lives in a separate repository and host (`app.spirohealth.org`).

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
npx --yes serve .
```

## Deploy (Vercel)

Pushing `main` deploys the static root to Vercel at `spirohealth.org`.
Keep `app.spirohealth.org` on the separate clinical application infrastructure.

## Builder

Site built by [10xcore.com](https://10xcore.com).
