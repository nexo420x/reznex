# Cookie consent review — 2026-10-11

The root layout previously loaded Google Analytics, Vercel Analytics, Speed
Insights and automatic Google One Tap before consent. The internal tracker
checked the stored choice but ignored its expiration.

Analytics now mount behind ConsentAnalytics, initially disabled on the server
and client. All consumers share timestamp validation: missing, malformed,
future and expired timestamps fail closed, including legacy undated choices.
Automatic One Tap was removed from the root; explicit login remains available.
Withdrawal removes the internal visitor ID and accessible first-party Google
analytics cookies, then reloads to discard loaded third-party scripts. Other
tabs synchronize through storage events; expiration is checked every second
and on window focus. Previously transmitted records are not automatically
deleted. Third-party cookies cannot be deleted by this origin.

Validation: TypeScript passed; consent validation exercised missing consent,
accept/refuse, missing/malformed/future/expired dates and unavailable storage.
This is a source review, not a production browser/network audit or legal
certification.

Before asserting compliance:

- In production, inspect Network, cookies and local/session storage using a
  fresh browser profile before choosing, after refusal, after acceptance,
  after withdrawal and across tabs. Repeat in Romanian and English and after
  navigation. Check injected hosting scripts as well as application code.
- Verify actual Google/Vercel retention, purposes, advertising settings,
  processing agreements and international transfer safeguards. Publish the
  real retention periods and recipients in the privacy notice; do not guess.
- Inventory all essential preference/authentication storage and server logs,
  with purpose and retention. Consent storage is local to the browser and is
  not an independent server-side audit trail.
- Have the controller's privacy notice and actual processing assessed together.
  A banner alone cannot establish full GDPR compliance.

Sources: Romanian Law 506/2004, Article 4(5)-(6),
https://legislatie.just.ro/Public/DetaliiDocumentAfis/214211 ; EDPB Cookie Banner
Taskforce report,
https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf
