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

> Note: you also have `e-commerce-app` (hyphenated, empty). Two near-identically named repos is
> confusing, and the empty one makes the profile look inactive.

---

### `clone-batch` — empty scratch repo
**Description**
> Empty scratch repository — no code, kept only for history.

**Topics:** `scratch` `archive`

> Truly empty: a README and a zero-byte file called `file1`. **Deleting this is better than
> describing it.** The description above is only so it isn't blank if you keep it.

---

### `e-commerce-app` — empty, superseded
**Description**
> Superseded by Ecommerce-App — this copy is empty. See github.com/SUB-Bzero/Ecommerce-App instead.

**Topics:** `ecommerce` `archive`

> This is the hyphenated, empty twin of `Ecommerce-App`. Having both makes the profile look
> neglected. **Delete this one.**

---

### `CodeByJay` — this portfolio
**Description**
> My developer portfolio — dark neon single-page site built with React 19, TypeScript, Vite and Tailwind CSS v4.

**Homepage:** your Vercel URL once deployed
**Topics:** `portfolio` `react` `typescript` `tailwindcss` `vite` `personal-website` `frontend`

---

## Cleanup worth doing while you're in there

These five repos have no code and drag down the profile — recruiters read the repo list.

| Repo | Contents | Suggested action |
|---|---|---|
| `clone-batch` | a README and an empty file called `file1` | delete or archive |
| `e-commerce-app` | only a README | delete — superseded by `Ecommerce-App` |
| `CodeByJay` | only a README | will be this portfolio once pushed |
| `Ecommerce-App` | a `Downloads/` folder holding a Leebrown README | flatten it, or archive |

Also worth doing, in order of impact:

1. **Set a profile bio** — you currently have none. One line: *"Full-stack developer · React, TypeScript, Firebase & AWS · Pretoria, ZA"*, plus location and a link to the portfolio.
2. **Pin your 6 best repos** — GitHub lets you pin exactly 6. Suggested: `shoe-cleaning`, `cloud-deploy-pipeline`, `beauty-salon`, `alekyle`, `terlyBuz`, `Centro-Medico`.
3. **Add a `.github` repo with a profile README** — the special repo named exactly `SUB-Bzero` renders a custom banner at the top of your profile page.
4. **Use the same one-line description everywhere** — GitHub, the portfolio, LinkedIn. Consistency is what makes a personal brand stick.
