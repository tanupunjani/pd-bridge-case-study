# ParkinKind website

This checkout contains the current public site and a separate visual preview. ParkinKind is the consumer product name. The historical repository name remains unchanged so existing links continue to work.

- [Current website](https://parkinkind.com/)
- [Published privacy policy](https://parkinkind.com/privacy.html)
- [Published support page](https://parkinkind.com/support.html)
- [Targeted design preview](https://brand-v2-final-review.parkinkind-brand-v2-review.pages.dev/)
- [Native iPhone source](https://github.com/tanupunjani/pd-bridge-ios)

## Structure

`preview/parkinkind-brand-v2/` contains the HTML, CSS, JavaScript and assets for the separate review preview. The preview is `noindex` and is deployed to its own Cloudflare Pages project. The root site and the production Cloudflare project are not part of this preview deployment. Website interactions use synthetic example data and do not connect to the app or collect diary records.

The local `private-evidence/` directory contains the photo and video source register and is excluded from Git and the deployment. Keep that register with the private release evidence; do not publish it as a visitor page. See [the targeted content audit](docs/parkinkind-preview-content-audit.md) for copy and licensing decisions.

## Publication boundary

The redesign remains pending founder visual approval. Do not replace the production website or its Apple-facing privacy and support URLs until the preview is approved and replacement links are verified. The site must not claim diagnosis, treatment advice, clinical validation, automatic emergency monitoring, AI analysis, public App Store availability, or guaranteed notification delivery.
