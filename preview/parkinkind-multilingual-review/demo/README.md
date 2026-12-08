# ParkinKind conference demonstration

Permanent public address: <https://parkinkind.com/demo/>. This is a static browser demonstration, separate from the native iPhone application.

- Displayed profiles, routines, observations, charts, and visit details are predefined fictional samples. Buttons change only the current page's temporary presentation; refreshing restores the starting examples.
- The demo has no backend, account flow, analytics, microphone/camera use, or health-data submission. Its optional future-testing email link opens a message to `hello@parkinkind.com`; the page requests contact details and interest only, and tells visitors not to include health information.
- The page remains marked `noindex` for direct conference sharing. The independent Cloudflare Worker serves only `/demo` and `/demo/*`; the existing homepage, privacy page, and support page remain on the parent Pages site.
- The native-app section includes an actual silent 60-second screen recording with synthetic entries. It is not a stock or AI-generated video.
- The responsive digital product card is at <https://parkinkind.com/demo/product-card/>. The QR image at `assets/parkinkind-demo-qr.png` points to the permanent demo address.
- The approved brain-and-journal logo and locally hosted Parkinsans and Newsreader fonts are copied from the reviewed brand assets. Font-license files are included alongside the fonts.

For local review, serve this directory as static files and open `index.html` at the server root. Cloudflare route configuration and local deployment notes are in `../cloudflare-demo-worker/README.md`.
