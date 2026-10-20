# Reznex Dynamic Island

Design reference: `public/apple.txt` (Apple Design), applied to the web with the existing Framer Motion dependency. No new packages or database changes.

## Apple reference audit

Primary sources consulted:

- [Apple's Live Activities guidelines](https://developer.apple.com/design/human-interface-guidelines/live-activities)
- [iPhone Dynamic Island interactions](https://support.apple.com/en-gb/guide/iphone/iph28f50d10d/ios)
- [Design dynamic Live Activities, WWDC23](https://developer.apple.com/videos/play/wwdc2023/10194/)
- [ActivityKit presentations](https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities)

| Characteristic | Reznex implementation |
| --- | --- |
| Compact leading/trailing information | Activity symbol, concise title, meaningful state indicator |
| Expanded presentation | Rounded black surface with full title, details and controls |
| Minimal presentation for a second activity | Separate circular button; selects the other activity |
| Opaque black background | Solid black, restrained shadow, system typography; no gold glow |
| Touch and hold to expand | 400 ms hold, plus tap and keyboard activation for the web |
| Collapse and switch gestures | Horizontal drag collapses details, switches simultaneous activities or dismisses a single activity |
| Fluid transitions | Interruptible spring layout, continuous drag tracking, velocity-based release decision |
| Useful live information | RezAI pending/completed/failed; connection lost/restored |
| User control | Collapse, dismiss, outside-click collapse, Escape; timers pause while interacting |
| Accessibility | Polite live announcements, visible focus, translated labels, reduced-motion and increased-contrast preferences |
| Native hardware and system integration | Not available to this website: camera cutout, Face ID, calls, AirDrop, system timers, media sessions and OS-selected activities |
| Other native Live Activity surfaces | Lock Screen, StandBy, Apple Watch and CarPlay require native ActivityKit integration; not simulated here |

This is a web adaptation, not a claim of pixel-identical native rendering or Apple's unpublished spring constants. The native idle hardware cutout is intentionally absent: Reznex renders nothing when there is no relevant activity.

## Event policy

No welcome messages on page load, authentication refresh or tab return. The provider no longer subscribes to authentication. Routine `welcome`, `favorite`, `copy` and `search` events are ignored, preserving callers without allowing redundant global notifications.

Use a stable `id` for an ongoing task. `duration: 0` persists until updated or dismissed; update that same ID on success/error. The provider retains up to three activities and presents up to two at once. Producers must always finish pending tasks, including errors. Dismissing an activity hides its UI; it does not cancel the underlying operation.

Network notifications use browser connectivity events, not a claim that a particular backend is healthy. A successful page load while online is silent.

All new strings use the existing RO/EN dictionary. `titleKey` and `detailKey` resolve at render time so an activity follows live locale changes. No user content is sent for translation and no LLM translation costs are introduced.
