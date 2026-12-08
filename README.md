# ParkinKind website

This checkout contains the reviewed ParkinKind production site and its separate design preview. ParkinKind is the consumer product name. The historical repository name remains unchanged so existing links continue to work.

- [Current website](https://parkinkind.com/)
- [Official LinkedIn Company Page](https://www.linkedin.com/company/parkinkind/)
- [Published privacy policy](https://parkinkind.com/privacy)
- [Published support page](https://parkinkind.com/support)
- [Interactive browser demonstration](https://parkinkind.com/demo/)
- [Targeted design preview](https://brand-v2-final-review.parkinkind-brand-v2-review.pages.dev/)
- [Native iPhone source](https://github.com/tanupunjani/parkinkind-ios)

## Structure

`production/parkinkind-com/` contains the reviewed production site served at `parkinkind.com`. `preview/parkinkind-brand-v2/` remains a separate `noindex` design preview. The interactive demo is served separately at `/demo/`; it uses synthetic examples and does not connect to the native app or collect diary records.

The local `private-evidence/` directory contains the photo and video source register and is excluded from Git and the deployment. Keep that register with the private release evidence; do not publish it as a visitor page. See [the targeted content audit](docs/parkinkind-preview-content-audit.md) for copy and licensing decisions.

## Publication boundary

The reviewed redesign was deployed to `parkinkind.com` on 7 December 2026. The earlier Cloudflare deployment remains available for rollback, and legacy GitHub Pages privacy and support URLs remain operational. The site must not claim diagnosis, treatment advice, clinical validation, automatic emergency monitoring, AI analysis, public App Store availability, or guaranteed notification delivery. The current native beta is build 1; a separate build 2 candidate remains local.
