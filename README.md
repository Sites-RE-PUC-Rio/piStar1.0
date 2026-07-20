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

On this machine, the full path is:

```text
/Users/nitanilla/Documents/GitHub/piStar1.0/tool/index.html
```

If the browser blocks local file loading in your environment, run a small local web server from the project folder and open the shown local URL.

Example:

```bash
cd /Users/nitanilla/Documents/GitHub/piStar1.0
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/tool/
```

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
cd /Users/nitanilla/Documents/GitHub/piStar1.0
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
