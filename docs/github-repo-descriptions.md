# GitHub repo descriptions — SUB-Bzero

Copy-paste sheet. Descriptions are written to match the tone of your READMEs and stay under
GitHub's 350-character limit. Topics are lowercase, hyphenated, and count toward repo discovery —
right now none of your repos have any.

---

## Fastest path

**Option A — run the script (applies everything at once, ~30 seconds)**

```bash
GH_TOKEN=ghp_yourtoken bash scripts/update-github-repos.sh
```

Create the token at <https://github.com/settings/tokens/new?scopes=repo> with the **`repo`** scope.
It must be a *classic* PAT — GitHub App / integration tokens get `403 Resource not accessible by
integration` on metadata writes.

**Option B — the GitHub UI (no token)**

For each repo: open it → click the ⚙️ **gear** next to *About* on the right → paste the description
and homepage → **Save**. Then click the gear again and add the **Topics**.

---

## The descriptions

### `shoe-cleaning` — Leebrown Cleanit
**Description**
> Full-stack laundry & shoe-care platform: multi-step booking, live order tracking and a bulk admin dashboard. React 19 + TypeScript + Firebase.

**Homepage:** `https://leebrown-let-it-shine.web.app`
**Topics:** `react` `typescript` `firebase` `firestore` `tailwindcss` `vite` `booking-system` `admin-dashboard` `saas`

> ⚠️ Your current homepage field is `https://leebrown-let-it-shine.web.app fully functional` — the
> words "fully functional" ended up inside the URL box. Fix it to just the URL.

---

### `beauty-salon` — Berly Beauty
**Description**
> Luxury salon & wellness site with a bespoke Firebase CMS — drag-and-drop gallery, promotions engine with auto-expiry, and WhatsApp booking. React + TypeScript.

**Homepage:** `https://berly-beauty.web.app`
**Topics:** `react` `typescript` `firebase` `firestore` `tailwindcss` `cms` `lead-generation` `whatsapp`

---

### `alekyle` — AleKyle Connect
**Description**
> Multi-service business platform — shuttle, courier, event decor and mentorship — on one premium glassmorphism design system. Zero runtime dependencies.

**Homepage:** `https://keen-cocada-018d15.netlify.app/`
**Topics:** `html` `tailwindcss` `javascript` `landing-page` `netlify` `glassmorphism` `responsive`

---

### `cloud-deploy-pipeline` — Automated Cloud Deployment
**Description**
> Containerised Flask + PostgreSQL app shipped to AWS as code: Terraform modules, 4-stage GitHub Actions pipeline, health-checked deploys and automatic rollback.

**Homepage:** leave empty (or point at a writeup)
**Topics:** `aws` `terraform` `docker` `github-actions` `ci-cd` `devops` `flask` `postgresql` `infrastructure-as-code` `cloudwatch`

> This is your strongest repo for job applications and it's the least visible. Consider renaming it
> to **`aws-terraform-cicd-pipeline`** — "cloud-deploy-pipeline" describes nothing specific.

---

### `terlyBuz` — Green World Angola
**Description**
> Zero-dependency storefront for a natural supplements catalogue in Angola — vanilla JS, localStorage cart and WhatsApp checkout. No build step.

**Homepage:** leave empty (no live URL yet)
**Topics:** `javascript` `vanilla-js` `ecommerce` `whatsapp` `static-site` `storefront`

> The name is cryptic and the repo is in Portuguese, so the description carries the weight here.
> Consider renaming to **`green-world-storefront`**.

---

### `Centro-Medico`
**Description**
> Clinic management architecture — role-based Firestore security rules, composite index strategy and a React + TypeScript frontend.

**Homepage:** leave empty
**Topics:** `react` `typescript` `firebase` `firestore` `security-rules` `healthcare` `architecture`

> The code lives in a folder called `clinic-management-system-architecture (1)` — the `(1)` and the
> spaces mean it was dragged in from a Downloads folder. Moving the contents to the repo root (and
> removing the space) would make the repo look considerably more deliberate.

---

### `Ecommerce-App` — early prototype
**Description**
> Early Leebrown shoe-store e-commerce prototype — the precursor to the production laundry platform.

**Homepage:** leave empty
**Topics:** `ecommerce` `prototype` `archive`

---

### `CodeByJay` — this portfolio
**Description**
> My developer portfolio — dark neon single-page site built with React 19, TypeScript, Vite and Tailwind CSS v4.

**Homepage:** your Vercel URL once deployed
**Topics:** `portfolio` `react` `typescript` `tailwindcss` `vite` `personal-website` `frontend`

---

## Done

- `clone-batch` and `e-commerce-app` were empty and have been deleted — the profile shows
  8 repos with real content instead of 10 with two blanks.
- Profile bio, location, website and the `SUB-Bzero` profile README are all set.
- Pinned repos: see the live profile.

## Still worth a look

| Repo | Contents | Suggested action |
|---|---|---|
| `Ecommerce-App` | a `Downloads/` folder holding a Leebrown README | flatten it, or archive |

1. **Use the same one-line description everywhere** — GitHub, the portfolio, LinkedIn.
   Consistency is what makes a personal brand stick.
