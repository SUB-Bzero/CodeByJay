# How to publish this profile README

## ⚠️ The repo name matters — and it is NOT `.github`

GitHub renders a profile README from a **special repository whose name exactly matches your
username**. Your profile is `github.com/SUB-Bzero`, so GitHub will only look at:

```
SUB-Bzero / SUB-Bzero
```

A repository called `.github` does **not** produce a profile README on your profile page. The
`.github` repo is a different thing — it's a community-health repo for orgs (issue templates,
`CONTRIBUTING.md`, `SECURITY.md`), and it only does anything useful on personal accounts when it
holds a `FUNDING.yml`. I told you `.github` was the one in my last message; that was wrong.

## Steps

1. **Create the repo** — <https://github.com/new>
   - Owner: `SUB-Bzero`
   - Repository name: **`SUB-Bzero`** (exactly)
   - Visibility: **Public**
   - Tick **"Add a README file"**
   - It must not be empty, or GitHub won't render it.

2. **Replace `README.md`** with the `README.md` from this folder.
   You can drag-and-drop it into the GitHub web editor — no clone needed.

3. **Add the banner image**
   - Create a folder named `assets` in the repo.
   - Upload `assets/banner.svg` into it.

   SVG works on GitHub in `<img>` tags and scales sharply at any width. If you'd rather use a PNG,
   open the SVG in a browser and screenshot it at 1200×300, then reference `banner.png` instead.

4. **Show it on your profile** — it appears automatically at the top of
   <https://github.com/SUB-Bzero>. No setting to enable.

5. **Pin your best repos** — on your profile click **Customize your pins** and select:
   `shoe-cleaning`, `cloud-deploy-pipeline`, `beauty-salon`, `alekyle`, `terlyBuz`, `Centro-Medico`.

## Before you publish — replace these

| Placeholder | Where | What to do |
| :--- | :--- | :--- |
| `hello@jaystack.dev` | `README.md`, twice | Use your real address. It is a placeholder I invented; if you don't own the domain, both buttons go nowhere. |
| Status badges | near the top | The "Open to work" badge is hard-coded. Delete it if you land something. |
| `Framer` badge | Toolkit → Frontend | Only keep it if you actually use Framer. I included it by inference from a repo — drop it if not. |
| Portfolio link | Should be added | Once the site is on Vercel, add a badge next to "Repositories" pointing at it. That's the most valuable single link on the page. |

## Things I deliberately left out

- **GitHub stats cards** (`github-readme-stats`). They're everywhere and they'd fight this design.
  Also, with 10 repos and low commit counts they'd advertise thin numbers. Add them later if the
  activity builds up.
- **A visitor counter / streak badge.** Same reason — decoration that doesn't say anything about you.
- **"Hi there 👋"**. The banner does that job with more taste.

## Keeping it accurate

This README duplicates content from the portfolio site. When you ship a new project, update:

- `examples/profile-repo/README.md` (this file what GitHub shows)
- `src/data/content.ts` (what the portfolio shows)
- the repo's own description and topics

Three places, one source of truth would be better — but GitHub renders its README from that repo
alone, so duplication is unavoidable.
