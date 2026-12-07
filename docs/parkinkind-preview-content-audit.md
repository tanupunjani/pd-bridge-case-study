# ParkinKind preview: targeted content and design audit

5 December 2026. Scope: `preview/parkinkind-brand-v2/` only. This is a review preview; the production website and native app were not changed.

## Page-by-page copy decisions

| Page / section | Previous visible copy | Revised visible copy or decision | Reason and source check |
| --- | --- | --- | --- |
| Home hero eyebrow | “A personal Parkinson’s journal” over an identifiable stock model | “A personal observation journal” | Keeps the product category clear without suggesting the person pictured has Parkinson’s. The footer still states the product's non-diagnostic purpose. |
| Home hero imagery disclosure | “Illustrative licensed stock footage · the person shown is not a ParkinKind user or endorser.” | Removed from hero; one concise footer note identifies photography as illustrative and does not identify subjects as users or patients. | Avoids repetitive legalistic copy while retaining truthful context. |
| Home editorial section | “More room for the day you had”; “Remembering it all shouldn’t be another burden.” | “A place for the details”; “Remember what happens between appointments.”; “For people living with Parkinson’s and the people who support them.”; “A moment you want to mention can be hard to recall weeks later. Write it down, record a voice note, or add it to a report when you’re ready. You choose what matters.” | Names the audience and gives a concrete reason to use the journal. The accompanying image is identified as illustrative in the footer. |
| Home stack introduction | “Move through a few ordinary moments and the gentle tools that can help keep them in view.” | “Four ways to keep track of what matters to you, without a daily score or required routine.” | States the value and voluntary use first. |
| Home six cards | Separate journal, voice, medication, sleep/mood, caregiver, and appointment cards with repeated feature descriptions | Four combined stories: journal/voice, daily routines, support/Insights, and appointment preparation | Reduces repetition and scrolling while retaining accurate feature coverage. |
| Home Insights | “Explore this simple illustrative graph. It uses synthetic values only…” | Retained | The visitor must not mistake graph values for patient outcomes or live app data. The native app has descriptive observation analytics, not diagnostic interpretation. |
| Home folder | “Explore the kinds of entries that can help you prepare…” and explicit synthetic examples | Retained | Needed to distinguish interactive website examples from genuine records; report selection and factual printable text exist in native source. |
| Home privacy and footer | Encrypted local vault, optional user-directed export, possible cloud-backed Files destination | Retained | Checked against `ProtectedObservationVault.swift`, `ObservationBackup.swift`, and `DiaryModel.swift`. Avoids claiming that export destinations are local only. |
| Features | Screenshot gallery, voice recording, medication schedule, appointment report, and interactive hotspot descriptions | Retained, except repetitive stock-photo credit captions removed | Checked against `NativeViews.swift`, `Observation.swift`, and `DiaryModel.swift`. No claim of diagnosis, adherence verification, guaranteed reminder delivery, automatic emergency action, or public availability. |
| Preview privacy | Detailed local storage, backup, deletion, permission and safety copy | Retained | Preview page clearly links to the published policy. Production policy remains authoritative. |
| Preview support | Export, restore, deletion and support steps | Retained | Preview page clearly links to the published support page. |
| Photo credits | Public page and repeated captions | Removed from deployment bundle; local private source register preserved under `private-evidence/` and excluded from Git | Pexels attribution is optional. Sources, creator names, source URLs and use notes remain available for review. |

## Native claim check

- The app records medication plan names, prescribed-dose text and schedule slots entered by the user (`Observation.swift`; `NativeViews.swift` plan form). It does not calculate a recommended dose.
- The app records authorship, including caregiver-assisted entries (`Observation.swift`; `NativeViews.swift`); the website says this is same-device assistance, not cloud collaboration.
- Voice notes are saved in the encrypted local vault and are not transcribed (`DiaryModel.swift`; `NativeViews.swift`).
- The printable report formats selected observations and describes voice audio as retained locally rather than embedded (`Observation.swift`; `NativeViews.swift`).
- The vault uses AES-GCM and passphrase-encrypted user-directed backup (`ProtectedObservationVault.swift`; `ObservationBackup.swift`). The website acknowledges that a cloud-backed Files destination may sync an exported copy.
- Reminder delivery is controlled by iOS and may be missed (`DiaryModel.swift`). The website does not promise delivery.

## Photography and licensing decision

The preview uses Pexels photographs and three Pexels videos listed in the local private source register. [Pexels permits website use and does not require attribution](https://www.pexels.com/legal-pages/license/), but its [terms prohibit depicting identifiable people as suffering from or medicating for an ailment and prohibit implied endorsement](https://www.pexels.com/terms-of-service/). The revised page describes only ordinary acts: writing, companionship and visiting a clinician. It never identifies a depicted person as having Parkinson's, using ParkinKind, or endorsing it. The hero eyebrow was made neutral for this reason. This contextual review does not establish model releases or rights beyond the Pexels licence; production use remains subject to owner review of the depicted-person context.

## Accessibility and performance evidence

See the generated browser report and recordings in `parkinkind-brand-final-review-evidence/targeted-corrections/` outside this public checkout. Chrome responsive checks covered 320, 390, 768, 1024 and 1440 CSS pixels and home, Features, preview Privacy and Support pages. The test inspected image loading, horizontal overflow, font loading, menu, tabs, graph, hotspot modal, video pause/resume and reduced-motion behavior. A full-page screenshot and intermediate scroll frames were inspected. Lighthouse is an automated screening tool, not proof of WCAG 2.2 AA compliance. Mobile Safari, screen-reader speech, and human usability remain separate checks before production publication.

## Brand foundation for a future LinkedIn Page

- Name: ParkinKind.
- Tagline: “Your journey. Your pace.”
- Positioning: a personal observation journal and appointment-preparation companion for people living with Parkinson's.
- Personality: calm, independent, respectful and precise.
- Visual identity: approved brain-to-journal symbol, Newsreader editorial headings, Parkinsans interface/body, white space with Velvet Sunrise plum, dusty rose and peach.
- Accurate current capabilities: user-entered observations, optional voice notes, user-entered medication routines and generic reminders, sleep and mood entries, descriptive Insights, selected factual appointment reports, caregiver-assisted authorship, encrypted local storage and user-directed export.
- Exclude claims of clinical validation, diagnosis, treatment advice, automatic fall detection, emergency monitoring, public App Store availability and AI analysis.
- Assets ready for owner review: approved logo SVG, favicon, website social preview, and current synthetic-data app screenshots. No LinkedIn Page or post was created.

### Measured browser screening

The local homepage Lighthouse run after the accessibility-name fix scored Performance 83, Accessibility 100, Best Practices 100 and SEO 69 in its simulated environment. Largest Contentful Paint was 4.7 seconds. SEO is reduced by deliberate `noindex` on the private review preview; this is not a production SEO score. The video-led hero remains the main measured performance cost, so its production performance should be checked again on the final host and a real phone. The Lighthouse accessibility score is not a WCAG conformance claim.

At 200% root text sizing, the desktop editorial heading initially extended beyond a 1024px viewport. The heading minimum size and header wrapping were corrected; the subsequent 1024px check showed no page-level horizontal overflow. On narrow screens the folder tab strip intentionally scrolls sideways inside its own container and now provides a visible swipe instruction. The remaining Chrome emulation and automated scans do not replace Mobile Safari or manual assistive-technology review.

The tiny SVG graph dots are now decorative for assistive technology; the same sample values remain selectable through separate 44px-high buttons beneath the graph. This removes redundant small keyboard targets without losing access to a point's information.


## Final targeted review — 7 December 2026

- After reviewing the Pexels use restrictions, the close-up “Tender Moment Between Generations” photograph was removed from the public preview because its caregiving context could be read as medical care. The Home Support & Insights card now uses the already licensed, ordinary companionship photograph `walk-together.jpg`. Both original image files are retained only in the ignored `private-evidence/retired-preview-photos/` folder; they are not in the deploy bundle. The complete source and use register remains private.
- The reviewed Pexels license permits website and promotional use without required attribution, but disallows implied endorsement and prohibited medical-ailment context. This is not a model-release opinion: Pexels says users remain responsible for any additional permissions. Before production use, the owner should review the full image set in context and any additional rights needs. See the [Pexels License](https://www.pexels.com/legal-pages/license/) and [Terms of Service](https://www.pexels.com/terms-of-service/).
- The Insights data buttons now keep their visible day and count as the accessible name, with the synthetic-data explanation as a description. The collection is a named group. This corrected the `label-content-name-mismatch` issue found by axe.
- Final browser check: no axe-detected WCAG A/AA rule violations on Home, Features, Privacy or Support at 320, 390 and 1440 CSS px. Axe returned manual-review items for color contrast over video/gradient backgrounds and an incomplete feature label check; these remain human verification items. Responsive overflow and broken-image checks were clear at 320, 390, 768, 1024 and 1440 px. The reduced-motion emulation hid and paused the hero video and showed the still image. Chrome checks confirmed keyboard-arrow movement through folder tabs, week/month graph selection, sample-point status, gallery movement, and hotspot dialog open/close.
- Updated screenshots and continuous screen recordings are in the local evidence folder named above. Browser emulation is not a Mobile Safari or spoken VoiceOver test. There is no WCAG conformance claim.
- The latest Lighthouse measurement remains the earlier simulated run (Performance 83, Accessibility 100, Best Practices 100, SEO 69; LCP 4.7 s). It predates the final accessibility semantics and photo swap, so it is screening evidence only, not a fresh final performance measurement. Video remains the main performance cost. The review preview intentionally carries `noindex`; production SEO and sitemap checks remain pending approval of this preview.


## Content research used

The copy audit applies scannable section headings, concise objective copy, and direct answers near the point of need, informed by [NN/G’s web-writing research](https://www.nngroup.com/articles/how-users-read-on-the-web/) and [concise writing guidance](https://www.nngroup.com/articles/be-succinct-writing-for-the-web/). The Canadian plain-language standard frames clarity as helping the intended audience find, understand and use information ([Accessibility Standards Canada](https://accessible.canada.ca/standards-and-technical-guides/standards-and-technical-guides-database/can-asc-312025-plain-language?mode=full-html)). The feature stories start from the visitor’s practical progress—remember an observation, keep a user-entered routine in view, review saved entries and prepare a conversation—consistent with the Jobs-to-be-Done lens ([Harvard Business Review](https://hbr.org/2016/09/know-your-customers-jobs-to-be-done?version=published)). These sources informed this copy review; they are not product validation research.


## Final production-readiness check — 7 December 2026

This section supersedes the older Lighthouse numbers above. It records fresh tests of the deployed review preview, not the production-site redesign.

### Performance and LCP

Fresh Lighthouse 13.7.0 runs against `https://brand-v2-final-review.parkinkind-brand-v2-review.pages.dev/` used Chrome 158 headless on 7 December 2026. The mobile run used Lighthouse's Moto G Power (2022), Android 11 simulation; desktop used the Lighthouse desktop preset.

| Run | Performance | Accessibility (automated) | Best Practices | SEO | FCP | LCP | Speed Index | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile emulation | 100 | 100 | 100 | 69 | 0.9 s | 1.8 s | 1.1 s | 0 ms | 0.025 |
| Desktop | 100 | 100 | 100 | 69 | 0.3 s | 0.4 s | 0.4 s | 0 ms | 0.001 |

In both fresh reports, the LCP element was `img.hero-still` using `assets/photos/journal-elder.jpg`; the request is discoverable in the initial HTML and marked `fetchpriority="high"`. Its local source size is 171,725 bytes. Both performance results exceed the stated score and LCP targets in these lab conditions. They are synthetic lab results, not field-user measurements.

The hero video is still requested during initial page load in the deployed preview; the mobile Lighthouse network log transferred about 1.09 MB for the first clip. Thus, the requested deferral of nonessential video is **not complete**. A local deferral experiment was not accepted because its mobile run scored 87 with 4.1 s LCP; that experiment was discarded and never deployed. Keep the existing live preview unchanged until a deferral approach is measured successfully.

The SEO score of 69 is expected for this review environment: its `noindex,nofollow` directive makes the page non-crawlable. The preview should remain noindex. Do not interpret this score as a production SEO result.

### Accessibility and browser checks

- Prior automated axe scans found no detected WCAG A/AA rule violations on Home, Features, Privacy, and Support at 320, 390, and 1440 CSS px. Lighthouse accessibility scored 100 on both fresh runs. Neither result establishes WCAG 2.2 AA conformance.
- Earlier responsive checks covered 320, 390, 768, 1024, and 1440 CSS px; no page-level horizontal overflow or broken-image issue was found. A 200% root text-size check at 1024 px showed no page-level overflow.
- Reduced-motion emulation pauses and hides the hero video and retains the still image. Previously checked keyboard interactions include the folder tabs, graph period and sample-point controls, gallery navigation, and hotspot dialog.
- Safari/WebKit was exercised in Safari 26.6.2 on macOS 26.7.1, including responsive-width checks. This was Mac Safari, not Mobile Safari on an iPhone. Spoken VoiceOver navigation has not been verified.
- Manual contrast review over every moving-video frame, complete keyboard focus order through all six stacking cards, and a full manual WCAG 2.2 AA review remain outstanding. No conformance claim is made.

### Copy, photography, and live pages

The Home, Features, preview Privacy, and preview Support copy was reviewed against the current V1 description. It identifies a personal Parkinson's observation journal and appointment-preparation tool, describes local encrypted storage and user-directed exports, distinguishes synthetic examples, and avoids diagnostic, treatment, emergency-monitoring, clinical-validation, AI, or public-availability claims. The preview Privacy and Support pages link to the existing published pages.

The production URLs `https://parkinkind.com/`, `/privacy.html`, `/support.html`, `/robots.txt`, and `/sitemap.xml` returned successful responses in the latest check. The production homepage has a canonical URL and Open Graph image metadata. It remains the existing production site and was not changed. The V2 preview stays noindex and canonicalizes to its review host. Its homepage has social metadata and the approved logo favicon; `features.html` lacks a canonical URL, there is no V2 preview sitemap, and no structured-data block was found in the V2 pages. Production-specific metadata for a future V2 deployment is therefore still pending approval.

Pexels sources and usage notes remain in the private licensing register. The contextual review avoids depicting identifiable stock models as ParkinKind users, Parkinson's patients, or endorsers. It does not establish individual model releases or permissions beyond the stated Pexels license; owner review of those rights remains necessary before production use.

The obsolete, unreferenced local video `assets/video/journaling-at-home-7260651.mp4` has been removed from the working tree (2.39 MB). The deployed preview still returns that video URL successfully. A retired photo URL returns the site fallback HTML rather than an image. The video removal is not effective on the public preview until a later preview deployment or cache purge; production was not touched. Current video sources are approximately 1.0, 1.7, and 2.0 MB.

### Remaining before V2 production publication

1. Complete manual contrast review across video frames, full keyboard focus testing, and spoken VoiceOver on Mobile Safari or a real iPhone.
2. Resolve video deferral while retaining the current poster LCP and measuring at or below the target on mobile.
3. Confirm the applicable photo and model permissions for the final production context.
4. Prepare the production-host canonical URLs, sitemap, robots policy, social metadata, and structured data; remove noindex only on the approved public deployment.
5. Remove the stale preview video asset during a subsequent preview deployment and verify the retired URL no longer serves it.
6. Prepare the missing LinkedIn company-cover banner. The approved logo, favicon, and 1200×630 social-preview image already exist; no LinkedIn profile or post was changed.

No V2 redesign or production deployment was made during this check.
