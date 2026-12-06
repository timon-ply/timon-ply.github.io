# Go-live: timonply.com on GitHub Pages

Nothing here happens without the owner's explicit OK. DNS stays as it is.

Open before go-live
- Owner: wording for the reporting route in the Kalvenda terms, section 4
  (draft by the legal team).
- Owner: NeonRoutine texts come from a store draft marked not for submission.
- Exactake pages state "176 nutrient values"; recount on release day.

Steps
1. GitHub > timon-ply/timon-ply.github.io > Settings > Pages > Build and
   deployment > Source: "GitHub Actions". From now on only the `pages`
   workflow publishes; the last Jekyll build stays online until step 3.
2. Merge `x-website-overhaul` into `main` (owner's OK is the publication).
3. The `pages` workflow builds, tests and deploys (about two minutes).
   Settings > Pages must still show the custom domain timonply.com with
   "Enforce HTTPS" ticked.
4. Check: https://timonply.com/ , /de/ , /exactake/privacy.de/#health-connect ,
   /exactake/de/ , /support/#privacy-requests , /app-ads.txt ,
   /wunschkiste/privacy.de.html , one old alias such as /exactake/privacy.de.html
   and the legal links inside the Exactake app.

Back out: revert the merge commit on `main` and set Source back to
"Deploy from a branch" (main, root).

After go-live: the Jekyll files (`_config.yml`, `_layouts/`, `index.md`,
`support.md`, `assets/css`) are unused and can be removed in a later change.
