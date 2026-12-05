# ParkinKind preview: targeted content and design audit

5 December 2026. Scope: `preview/parkinkind-brand-v2/` only. This is a review preview; the production website and native app were not changed.

## Page-by-page copy decisions

| Page / section | Previous visible copy | Revised visible copy or decision | Reason and source check |
| --- | --- | --- | --- |
| Home hero eyebrow | “A personal Parkinson’s journal” over an identifiable stock model | “A personal observation journal” | Keeps the product category clear without suggesting the person pictured has Parkinson’s. The footer still states the product's non-diagnostic purpose. |
| Home hero imagery disclosure | “Illustrative licensed stock footage · the person shown is not a ParkinKind user or endorser.” | Removed from hero; one concise footer note identifies photography as illustrative and does not identify subjects as users or patients. | Avoids repetitive legalistic copy while retaining truthful context. |
| Home editorial section | “More room for the day you had”; “Remembering it all shouldn’t be another burden.” | “A place for the details”; “Remember what happens between appointments.”; “A moment you want to mention can be hard to recall weeks later. Write it down, record a voice note, or add it to a report when you’re ready. You choose what matters.” | Answers why to use the journal and what the visitor can do; paired with a large authentic stock photograph. |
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
