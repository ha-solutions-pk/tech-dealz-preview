# Design review

The redesign replaces the small photographic hero and repetitive card presentation with an editorial layout: large typography, graphite and warm paper surfaces, mint accents, more consistent spacing and a compact repair grid. The laptop explorer now appears before the repair catalogue.

## Desktop

![Desktop hero](design/desktop.webp)

## Exploded laptop

![Five aligned laptop layers](design/laptop-stack.webp)

The lid opens before the components separate. The display, keyboard deck, motherboard, battery and base stay aligned on one vertical axis. Scrolling backwards reassembles the laptop. The end of the sequence holds the separated view for inspection. The “Show all layers” control and repair buttons let visitors inspect the model without completing the scroll journey.

## Mobile

![Mobile laptop explorer](design/mobile.webp)

The part selector scrolls horizontally. The floating contact bar hides while the explorer is visible, keeping the controls accessible. Short screens use normal document flow and a static separated model; reduced-motion mode does the same.

## Validation

Verified against the production static export in Chromium with software WebGL:

- Production build and TypeScript pass.
- ESLint passes with four existing warnings (three redundant suppression directives and the footer's unoptimized image); no errors.
- Closed → open → separating → exploded sequence and reverse scroll return the expected progress.
- Main-layer hotspots and all repair controls update the detail panel; the enquiry link includes the selected repair.
- Manual full-stack mode and resuming scroll work.
- Native repair disclosures, FAQ accordion, and mobile navigation work.
- No horizontal overflow at 1440×900, 1024×768, 768×1024, 390×844, 375×667 and 320×740.
- At 390×844, the part selector fits in the viewport and the contact bar does not cover it.
- Reduced motion shows a static, fully separated model without a pinned scroll section.
- WebGL disabled shows the CSS poster while repair selection remains usable.
- JavaScript disabled keeps page content, native repair disclosures and FAQ answers readable.
- No browser JavaScript runtime errors in the interaction checks.

Screenshots are from the actual local production build. Real-device Safari/Firefox testing and live WhatsApp/message delivery are outside this verification. Existing business information was preserved from the repository and has not been independently reverified.
