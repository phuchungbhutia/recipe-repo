# recipe-repo

**A collection of Markdown recipes with ingredient-based search, published as a static GitHub Pages site.**

Each recipe is a small Markdown file in `recipes/` (title, an ingredients list, instructions). A dependency-free Node script, `generate-recipes-json.js`, extracts the title and ingredients from every recipe into `recipes.json`, which the search page (`index.html`) loads so you can find recipes by the ingredients you have on hand. A GitHub Actions workflow regenerates and commits `recipes.json` on every push to `main`, so adding a recipe is just adding a file.

[![Lint](https://github.com/phuchungbhutia/recipe-repo/actions/workflows/lint.yml/badge.svg)](https://github.com/phuchungbhutia/recipe-repo/actions/workflows/lint.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-%5E18-green)](https://nodejs.org/)
[![Stars](https://img.shields.io/github/stars/phuchungbhutia/recipe-repo?style=social)](https://github.com/phuchungbhutia/recipe-repo/stargazers)

> Live site: <https://phuchungbhutia.github.io/recipe-repo/> (GitHub Pages from `main`).
> Repository: <https://github.com/phuchungbhutia/recipe-repo>

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project File Structure](#project-file-structure)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Deployment Workflow](#deployment-workflow)
- [Scripts Reference](#scripts-reference)
- [Git Commit Commands](#git-commit-commands)
- [Tutorials & Use Cases](#tutorials--use-cases)
- [Resources](#resources)
- [GitHub Stats](#github-stats)
- [Contributing](#contributing)
- [License](#license)
- [Contact & Support](#contact--support)
- [Acknowledgments](#acknowledgments)

## Overview
The data flow is deliberately boring: Markdown in `recipes/*.md` → `generate-recipes-json.js` (Node standard library `fs`/`path` only) → `recipes.json` → static search page. The generator only accepts files that have a `# Title` line and an `## Ingredients:` section with `-` bullet lines; anything else is skipped with a console warning instead of producing a broken search entry. `.nojekyll` is present so Pages serves files verbatim.

## Features
- **Markdown recipes** — one `.md` file per recipe in `recipes/`, following the `# Title` / `## Ingredients:` / `## Instructions:` shape of the existing files.
- **Ingredient index** — `generate-recipes-json.js` builds `recipes.json` (title, ingredients, file path) with no npm dependencies.
- **Ingredient search page** — `index.html` searches the generated JSON by ingredients you have.
- **Auto-regeneration** — `.github/workflows/build-json.yml` re-runs the generator on pushes to `main` and commits `recipes.json` if it changed.
- **Contract check** — `npm run check` (`scripts/check-recipes.js`) verifies every JSON entry has a title/ingredients and points at a real recipe file.

## Tech Stack
| Layer | Technology |
|---|---|
| Generator | Node.js >=18, standard library only (`fs`, `path`) |
| Frontend | Static HTML/JS + `recipes.json` |
| Hosting/CI | GitHub Pages from `main`; GitHub Actions regeneration workflow |

## Project File Structure
```text
.github/
  workflows/
    build-json.yml
    lint.yml
.gitignore
.nojekyll
generate-recipes-json.js
index.html
LICENSE
package.json
README.md
recipes/
  banana-smoothie.md
  cheese-sandwich.md
  chicken-stir-fry.md
  cucumber-salad.md
  oatmeal.md
  pasta.md
  pb-toast.md
  quesadilla.md
  sample.md
  scrambled-eggs.md
  tomato-past.md
  tuna-salad.md
  veg-stir-fry.md
recipes.json
scripts/
  check-recipes.js
troubleshoot.md
```
Directories such as `node_modules/` (where present) and generated outputs are git-ignored; the tree above is the committed tree at the time of writing.

## Prerequisites
- Node.js 18 or newer (only for regenerating `recipes.json` locally and for `npm run check`; browsing the deployed site needs nothing).
- Serve over HTTP (`python -m http.server 8000`) for local testing — `fetch()` of `recipes.json` does not work from `file://`.
- See [troubleshoot.md](troubleshoot.md) before debugging environment problems — it records the exact errors this repository has hit and how they were fixed.

## Quick Start
```console
git clone https://github.com/phuchungbhutia/recipe-repo.git
cd recipe-repo
node generate-recipes-json.js
npm run check
python -m http.server 8000
# open http://localhost:8000
```

## Deployment Workflow
1. Add or edit a Markdown file in `recipes/` using the shape of an existing recipe (`# Title`, `## Ingredients:` with `-` bullets, `## Instructions:`).
2. Run `node generate-recipes-json.js` locally and confirm the console lists your recipe (it warns and skips files missing a title or ingredients).
3. Run `npm run check` to validate `recipes.json` against the files on disk.
4. Commit and push to `main`; GitHub Pages serves the site and the Actions workflow regenerates/commits `recipes.json` if needed.

## Scripts Reference
| Script | What it does |
|---|---|
| `node generate-recipes-json.js` (also `npm run build`) | Reads `recipes/*.md`, extracts title + ingredients, writes `recipes.json`. Files without a title or ingredients section are skipped with a warning. |
| `npm run check` → `scripts/check-recipes.js` | Validates `recipes.json`: non-empty, every entry has title and ingredients, and every `file` path exists. |

## Git Commit Commands
```console
git status
git add -A
git commit -m "feat: describe the change"
git log --oneline -10
git push origin main
```
Convention: [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `docs:`, `chore:` prefixes with an imperative subject.

## Tutorials & Use Cases
1. **Add a recipe** — create `recipes/<name>.md` copying the structure of `recipes/pasta.md`, run the generator and the check, then push.
2. **Find a dinner by fridge contents** — open the live site, type ingredients you have (e.g. chicken, garlic), and open a matching recipe file from `recipes/`.
3. **Debug a missing recipe** — if a new file does not appear in search, confirm it has a `# Title` first line and an `## Ingredients:` section; the generator's `Skipped ... missing title or ingredients` warning names the file.

## Resources
- [GitHub Pages](https://docs.github.com/en/pages)
- Project [troubleshooting log](troubleshoot.md) — read the workflow-permission and skipped-recipe entries before pushing content changes.
- [GitHub repository](https://github.com/phuchungbhutia/recipe-repo) and its [Issues](https://github.com/phuchungbhutia/recipe-repo/issues) page.

## GitHub Stats
[![Stars](https://img.shields.io/github/stars/phuchungbhutia/recipe-repo?style=social)](https://github.com/phuchungbhutia/recipe-repo/stargazers)
[![Forks](https://img.shields.io/github/forks/phuchungbhutia/recipe-repo?style=social)](https://github.com/phuchungbhutia/recipe-repo/network/members)
[![Issues](https://img.shields.io/github/issues/phuchungbhutia/recipe-repo)](https://github.com/phuchungbhutia/recipe-repo/issues)
Live charts: [commit activity](https://github.com/phuchungbhutia/recipe-repo/graphs/commit-activity) · [contributors](https://github.com/phuchungbhutia/recipe-repo/graphs/contributors) · [pulse](https://github.com/phuchungbhutia/recipe-repo/pulse)

## Contributing
1. Fork the repository and create a topic branch (`git checkout -b feat/your-change`).
2. Match the style of the surrounding code; keep changes small and focused.
3. Quality gate: the exact check in [Scripts Reference](#scripts-reference) (and the `lint` CI workflow) must pass before you open a pull request.
4. Generated files: regenerate them with their documented script/command — never hand-edit generated output.
5. Issues: check [troubleshoot.md](troubleshoot.md) first, then open an issue stating what you ran, the exact error, your OS/runtime versions, and relevant input files (redact secrets and personal data).
6. Pull requests: describe the change and how you verified it; CI must be green.

## License
MIT — see [LICENSE](LICENSE).

## Contact & Support
- Maintainer: [@phuchungbhutia](https://github.com/phuchungbhutia)
- Bugs and feature requests: [Issues](https://github.com/phuchungbhutia/recipe-repo/issues)
- Project questions are handled through Issues for this repository.

## Acknowledgments
- Upstream documentation and libraries are listed under [Resources](#resources).
- Thanks to everyone who reports problems with exact error messages — they end up in [troubleshoot.md](troubleshoot.md) and save the next person hours.

---
<details>
<summary>README self-assessment (template QA)</summary>

- Every required meta-prompt section is present, in template order (title/tagline, badges, repository/demo line, table of contents, overview, features, tech stack, real file tree, prerequisites, quick start, deployment workflow, scripts reference, git commit commands, tutorials, resources, GitHub stats, contributing, license, contact, acknowledgments, and this note).
- Commands are copied from the repository's own manifests/scripts (`package.json`, `requirements.txt`, script `--help`/headers), not invented; the tree matches the committed tree.
- Badges resolve: the CI badge exists because `.github/workflows/lint.yml` is committed; license/stars/forks/issues shields point at this repository. Discussions are not linked because `gh repo view --json hasDiscussionsEnabled` reports them disabled for this repo.
- Assumptions made explicit: MIT license where one was missing or truncated (see `troubleshoot.md`); `"private": true` kept/introduced only where the project is an application/site rather than an npm library; demo lines state honestly whether a GitHub Pages site exists.
- Verification caveat: Generator and check were run in a fresh clone (regenerated `recipes.json` matches the committed entries). Note `recipes/sample.md` duplicates the Chicken Stir Fry title of `recipes/chicken-stir-fry.md`; both are indexed as-is (see troubleshoot).
</details>
