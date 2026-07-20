# piStar 1.0

This repository contains a local adaptation of the piStar modelling tool so it can be used with the iStar 1.0 notation from the i* Quick Guide.

The original piStar project is an open-source browser-based iStar modelling tool. This copy was modified because the downloaded piStar code was oriented to iStar 2.0 concepts, while the target diagrams and course/reference material use iStar 1.0.

## What Changed

The tool was adapted to support iStar 1.0 terminology and visual notation, including:

- iStar 1.0 intentional elements: `Goal`, `Task`, `Resource`, `Softgoal`, and `Belief`.
- iStar 1.0 actors: `Actor`, `Agent`, `Role`, and `Position`.
- iStar 1.0 actor links: `IsPartOfLink`, `IsALink`, `PlaysLink`, `CoversLink`, `OccupiesLink`, and `InsLink`.
- iStar 1.0 intentional links: `MeansEndLink`, `DecompositionLink`, `ContributionLink`, and `AwarenessLink`.
- iStar 1.0 dependency types: goal, task, resource, and softgoal dependencies.
- The `DecompositionLink` shape now uses the line-style decomposition notation shown in the iStar 1.0 guide, instead of the previous dotted/pointed dependency-style marker.

The user interface labels, validation constraints, metamodel definitions, save/load metadata, and visual shapes were updated to match this iStar 1.0 adaptation.

## How To Run Locally

No installation is required. The tool runs directly in the browser.

Open this file:

```text
tool/index.html
```

If the browser blocks local file loading in your environment, run a small local web server from the project folder and open the shown local URL.

Example:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/tool/
```

## Publishing With GitHub Pages

This repository is ready to be published as a static GitHub Pages site.

The root `index.html` redirects to the actual application in `tool/`, so GitHub Pages can publish from the repository root.

To enable it on GitHub:

1. Push this repository to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings`.
4. Open `Pages`.
5. Under `Build and deployment`, choose `Deploy from a branch`.
6. Select the branch you want to publish, usually `main`.
7. Select the folder `/ (root)`.
8. Click `Save`.

After GitHub finishes publishing, the site will be available at the GitHub Pages URL shown in the `Pages` settings.

## Example Model

This repository includes a loadable example model based on the package-organizer diagram:

```text
istar10-package-organizer.txt
```

To load it:

1. Open `tool/index.html`.
2. Click `Load model`.
3. Select `istar10-package-organizer.txt`.

## Main Files Modified

The iStar 1.0 adaptation is mainly implemented in:

- `tool/language/metamodel.js`
- `tool/language/constraints.js`
- `tool/language/shapes.js`
- `tool/language/ui.metamodel.js`
- `tool/app/istarcore/fileManager.js`
- `tool/app/ui/istarmodels.js`
- `tool/app/ui/ui.js`
- `tool/app/ui/controllers/addButton.js`
- `tool/app/ui/models/addButton.js`
- `tool/index.html`

## Uploading Changes To GitHub

From the project folder:

```bash
git add .
git commit -m "Adapt piStar to iStar 1.0"
git push
```

The same can be done with GitHub Desktop by opening this repository, reviewing the changed files, committing to the current branch, and pushing to origin.

## Original Project

The original piStar tool is open source and was described as:

> piStar Tool - A Pluggable Online Tool for Goal Modeling.

Reference:

Pimentel, Joao and Castro, Jaelson. piStar Tool - A Pluggable Online Tool for Goal Modeling. 2018 IEEE 26th International Requirements Engineering Conference, pp. 498-499.

## License

This project keeps the licensing terms of the original piStar repository. See `LICENSE` for details.
