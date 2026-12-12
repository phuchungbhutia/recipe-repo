# Troubleshooting — recipe-repo

Every problem hit while building/running recipe-repo, with cause and the fix that shipped (or, where marked OPEN, the known blocker that remains). Read this before debugging — most traps are environment-specific and repeat.

## 1. 7. Publishing & repo
### 7.1 LICENSE truncated mid-sentence at 882 bytes
- **Problem:** `LICENSE` ended at `THE AUTHORS OR COPYRIGHT HOLDERS` with no closing text, so GitHub classified the repo license as 'Other' instead of MIT.
- **Cause:** License text pasted incompletely (the file stops exactly where many templates wrap to a second page).
- **Fix:** Replaced with the complete standard MIT text (`Copyright (c) 2026 phuchungbhutia`).

### 7.1 Wrong active `gh` account on a multi-account machine
- **Problem:** `gh auth status` showed the owner account `phuchungbhutia` with `Active account: false` (another account was active), so pushes could have gone to the wrong identity or failed with 403.
- **Cause:** This machine has more than one logged-in GitHub account; `gh` only uses the active one.
- **Fix:** `gh auth switch --user phuchungbhutia`, then confirm with `gh auth status` (owner = Active: true) and `gh api user --jq .login` before any push.

## 2. 3. Build & typecheck
### 3.1 Regeneration workflow used actions v3 / Node 18 and had no `contents: write` permission
- **Problem:** `.github/workflows/build-json.yml` used `actions/checkout@v3`/`setup-node@v3` (Node 18) and committed `recipes.json` back with `git push` under the default token permissions. On current GitHub defaults the `GITHUB_TOKEN` is read-only for many repos, so that final push fails with 403 even though generation succeeded.
- **Cause:** Template workflow written when v3 was current and tokens defaulted to permissive.
- **Fix:** Workflow bumped to `actions/checkout@v4`/`actions/setup-node@v4` with Node 20, and `permissions: contents: write` added. A separate `lint.yml` (the CI badge target) runs the contract check without pushing.

## 3. 1. Setup & environment
### 1.1 New recipe silently missing from search (`Skipped ... due to missing title or ingredients`)
- **Problem:** If a Markdown file lacks a `# ` title line or an `## Ingredients:` section containing `-` bullets, the generator warns and omits it from `recipes.json` — the file exists on the site but is unsearchable.
- **Cause:** Generator extracts only those two sections by design; failures are warnings, not errors, so CI stays green.
- **Fix:** Follow an existing recipe's structure exactly (see `recipes/sample.md`); run `node generate-recipes-json.js` locally and read its warnings, then `npm run check`. No generator logic was changed.

## 4. 6. QA & finishing
### 6.1 `recipes/sample.md` duplicates `recipes/chicken-stir-fry.md` (same 'Chicken Stir Fry' title)
- **Problem:** Both files are indexed, so search shows the same title twice pointing at two files with identical ingredients.
- **Cause:** A sample file was committed alongside the real recipe it was copied from.
- **Fix:** Left as-is (both are valid recipes; deleting content was judged out of scope for a hygiene pass) and documented here + in the README caveats instead of silently renaming user content.

---
*Last updated 2026-12-12 alongside the repository audit/fix pass (manifests, license, CI lint, templated README, fresh-clone verification). Add an entry whenever a problem costs more than 15 minutes to diagnose.*
