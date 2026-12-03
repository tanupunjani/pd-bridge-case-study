# ParkinKind website

This repository hosts ParkinKind's current product and engineering site, its published privacy and support pages, and a separate preview of the next visual design. The repository's historical `pd-bridge-case-study` name and GitHub Pages path remain in use to keep Apple-facing links working. ParkinKind is the consumer product name.

- [Current site](https://tanupunjani.github.io/pd-bridge-case-study/)
- [Current privacy policy](https://tanupunjani.github.io/pd-bridge-case-study/privacy.html)
- [Current support page](https://tanupunjani.github.io/pd-bridge-case-study/support.html)
- [Redesigned preview for review](https://tanupunjani.github.io/pd-bridge-case-study/preview/parkinkind-2026-12-03/)
- [Native iPhone source](https://github.com/tanupunjani/pd-bridge-ios)

## Structure

The root `index.html`, `styles.css`, `privacy.html`, and `support.html` serve the existing production GitHub Pages site. `preview/parkinkind-2026-12-03/` contains the independent redesigned preview (`index.html`, `styles.css`, `landing.js`). `assets/` holds licensed/static brand imagery and actual application screenshots; sample diary entries in screenshots are synthetic. Interactive elements are client-side HTML, CSS and JavaScript. This repository does not host an application backend or receive health observations.

## Local review

Open the relevant `index.html` in a browser, or serve the repository with a local static-file server for reliable asset paths and JavaScript. Check the preview at narrow and wide viewports, keyboard navigation, image loading and Reduce Motion. Publication is through GitHub Pages from the default branch; the preview resides at its own path so it does not replace the current site.

## Publication boundary

The redesigned preview remains pending founder visual approval. Do not replace the root site or rename this repository until the privacy and support URLs have working, independently verified replacements. A future custom domain can point to approved hosting without changing this repository's historical record. Keep any future TestFlight link absent until Apple authorizes external testing.

ParkinKind is an observation journal and appointment-preparation companion. The site must not claim diagnosis, treatment advice, clinical validation, emergency monitoring, current AI analysis, or public App Store availability.
