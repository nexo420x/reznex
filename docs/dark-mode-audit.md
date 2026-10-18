# Dark mode refinement — 18 October 2026

Applied the local `public/apple.txt` guide: quiet layered surfaces, readable secondary text, immediate interaction feedback, short interruptible transitions, and reduced-motion support.

## Implementation

- Completed dark variants for page shells, cards, controls, notices, tables, navigation, lesson simulators, account/project forms, PWA workshop and administration styling. Preserved dark ink on solid yellow/lime actions and the white backing required by QR codes.
- Removed 24 decorative rotating-logo implementations, their render calls, unused image imports and obsolete homepage logo CSS. Navigation/footer brand marks remain.
- Corrected the Tailwind v4 custom dark variant and the PWA root selector. Restricted navigation material overrides to navigation, so the footer and spacer no longer receive an opaque panel background.
- Added a temporary 320 ms color transition when the theme changes; selection remains immediately interactive. Motion respects the OS reduced-motion setting. Theme controls use scoped spring layout IDs and arrow/Home/End keyboard navigation.
- Theme preference survives reloads, follows OS changes in automatic mode, synchronizes across tabs, and handles unavailable local storage. Browser chrome color follows the resolved theme.
- Added Romanian/English theme labels to `lib/i18n.ts`.
- Replaced the homepage trace's media-dependent initial markup with CSS animation to eliminate the reduced-motion hydration mismatch.

## Validation

- Production build and TypeScript validation.
- Chromium navigation and computed-color inspection across 80 static public routes, all 12 electronics lesson URLs, three authentication screens and an invalid verification detail URL. No horizontal document overflow in the 80-route desktop pass.
- Additional English mobile passes at 390 px in light and dark themes. Visually inspected homepage and expanded mobile navigation; checked affected routes again after corrections.
- Exercised OS dark preference, theme toggling, persistence after reload, cross-tab synchronization, transition cleanup and reduced-motion CSS. The mobile homepage/menu check completed without browser console errors after fixing the trace hydration mismatch.

The computed-color audit is a diagnostic, not a full accessibility certification: gradients, images, layered sibling backgrounds (including the contact button's yellow surface), disabled controls and all possible interactive states require visual judgment. Administration, signed-in account states, private projects and record-specific details received source review; they were not exhaustively exercised with authenticated accounts. No email, form submission, account mutation or database change was required.

## Button follow-up

The LinkedIn screenshot exposed a gap in the original checks: a light gradient with a dark-theme text override. The follow-up preserves dark ink on the cream LinkedIn action, amber RFID gradients, lime media actions and bright green simulator toggles. It also fixes hover backgrounds, social icon contrast, quiz answer states, sharing actions, partner contact links, pin filters and secondary labels inside clickable cards. Keyboard focus now has a contrasting outline in both themes.

`scripts/audit-button-contrast.cjs` adds screenshot-based background sampling, including gradients and sibling surface layers. Run against the local development server:

```powershell
$env:AUDIT_WORKERS='3'
node scripts/audit-button-contrast.cjs --all

$env:AUDIT_STATES='1'
node scripts/audit-button-contrast.cjs /despre /contact /antene
```

It inspects both themes by default; `AUDIT_THEME`, `AUDIT_URL`, `AUDIT_OUTPUT` and `CHROME_PATH` can override defaults. State mode samples hover and focus for up to 20 distinct control styles per route. It does not submit forms or test authenticated mutations. Disabled controls are excluded from numeric contrast checks and remain subject to source/visual review. Fixed overlays can occlude screenshot samples; flagged controls must be inspected individually before changing their colors.

The follow-up covered the 80 public routes in each theme, with targeted state checks and repeat checks after fixes. The account redirect needed a separate successful repeat. The resource calculator and phishing controls produced overlay-related false positives and were inspected individually. The LinkedIn action was also visually inspected at a 390 px mobile viewport; the five local hardening-demo toggles were exercised. Production build passed after permitting the existing Google Fonts download.

## Final surface and state review

- Rechecked 80 static public routes in dark mode with screenshot-based text sampling, plus all 12 electronics lessons, MFA, newsletter screens and an invalid verification detail. Account navigation redirects prevented this pass from inspecting authenticated account content.
- Fixed missing dark variants in Radio badges and selected SDR/ESP32 panels, quiz review states, antenna icons, administration status badges and offline calculator output. Added a restrained navy surface to the Zenith card while retaining the white logo backing. Reduced newsletter decorative glow to restore paragraph contrast.
- Normalized 194 invalid double-opacity utilities across 33 files; these formerly failed to generate the intended Tailwind styles.
- Rechecked corrected pages, including mobile Radio and Partners in Romanian and English. Production build and TypeScript passed; private record states still require authenticated visual verification. Disabled buttons and screenshot occlusion were excluded from confirmed defects.

## Media grid correction

The Media layout rendered its own page and ignored children, leaving two divergent implementations. Moved the visible design into page.tsx and restored a children-rendering layout with localized metadata. Press cards now have distinct graphite surfaces, visible borders, equal-height responsive tracks and dark arrows on lime controls. Fixed the reduced-motion hydration mismatch in Reveal. Also added missing dark rings to Partners/Memes surfaces and preserved the InstaPress logo backing. Browser checks passed at 390/1440 px in both themes (RO/EN), with six cards, no overflow and no console errors. Source scan found no other layouts missing children; a focused surface diagnostic also covered Learn, RFID, Smart Home, Partners, Memes, Library and Projects. Production build passed.
