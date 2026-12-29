# Ihjass Thasbekha — Portfolio

A static responsive portfolio intended for GitHub Pages. No build step, backend, API credentials or external JavaScript are required.

## Preview

Open index.html locally, or run from this folder:

```powershell
py -3.10 -m http.server 8000
```

Visit http://localhost:8000.

## Before publishing

Review every professional case-study statement and confirm that it may be shared publicly. The site includes the author's previously supplied professional email, LinkedIn profile, GitHub profile and broad Dubai, UAE location. Confirm these should be visible to the public. No phone number, private resume file, client documents, metrics from employment or company source code are included.

HelpFellow AI is linked to the successfully pushed repository. Its 15/15 offline and 2/2 Gemini smoke checks are observed results, not broad performance measurements. Delivery analytics, fashion and Project D are labeled by their actual development status; no links to unpublished repositories are included. The delivery chart uses fictional records. The HelpFellow example selector displays recorded output excerpts only, not a live model call.

## Publish via GitHub Pages

Create an empty public repository named ihjass.github.io on the Ihjass GitHub account. Choose no README, licence or .gitignore because this folder supplies its own files.

Run in the extracted portfolio folder:

```powershell
git init
git add index.html style.css script.js favicon.svg .nojekyll README.md
git status --short
git commit -m "Launch professional AI engineering portfolio"
git branch -M main
git remote add origin https://github.com/Ihjass/ihjass.github.io.git
git push -u origin main
```

Open the repository's Settings > Pages. Choose Deploy from a branch, branch main, folder /(root), and Save if Pages is not already enabled. Wait for GitHub to report deployment success. The expected site address is https://ihjass.github.io/.

If a repository with that name already exists, do not overwrite it; inspect it first and integrate changes deliberately.

## Add a resume later

For privacy, the portfolio doesn't ship a personal resume or phone number. Once the author approves an explicitly public resume PDF, copy it into this repository (for example resume.pdf) and add a link in the Contact section. Never publish unapproved personal details or documents.

## Maintenance

Update project statuses only after verifying published repositories, actual tests and demos. Keep case studies non-confidential. Verify contact links and check mobile layout after edits.
