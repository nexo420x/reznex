# Portfolio Studio

`/portofoliu` now builds an author-curated portfolio. The account download action opens the same editor.

## Workflow

1. Set a professional focus, introduction and optional contact details.
2. Select and order accessible Reznex projects; describe personal contributions and outcomes.
3. Request suggestions, edit skill statements and choose supporting projects. A skill enters the PDF only after explicit confirmation and while at least one supporting project remains selected.
4. Choose visible sections, generate the actual PDF preview, then download it. Editing document content invalidates the old preview.

Suggestions run locally without an LLM. Technology fields produce conservative usage suggestions; a small RO/EN rule set detects explicit implementation activities in descriptions. These rules are not an exhaustive semantic analysis, do not determine proficiency, and can miss relevant work. Authors must review suggestions and can add their own statements with project evidence. Negated/planned descriptions are excluded by basic rules; confirmation is still required.

## Storage and Supabase

**No SQL migration, new table, new environment variable or remote write is required.** Projects are read through the existing authenticated browser client and existing RLS. Queries are paginated in batches of 100.

Named variants (maximum 20) and the working draft are stored locally, separated by account ID and locale: `reznex:portfolio:v1:<userId>:<locale>` and `:working`. They do not synchronize between devices. Clearing browser data deletes them. On shared devices, browser storage remains on disk after logout; the UI isolates it by account but this is not encrypted storage. Storage errors are shown and do not prevent export. Only projects still accessible to the current account can be restored/exported.

## Localization

UI/PDF copy is registered in `lib/i18n.ts` through `lib/portfolio-messages.ts`. Titles, descriptions, category and difficulty use the existing `projects` content-translation cache, keyed by source version. Technical identifiers stay unchanged. Missing translations fall back to source content. The existing cache path may incur an LLM cost on a cache miss if configured; skill suggestions do not incur one.

Personal summaries, contributions, outcomes and edited skill statements have independent RO/EN drafts. They are not sent to the translation API. Authors prepare each language explicitly; switching locale never silently translates or overwrites their work. No new server-backed content entity has been introduced.

## Verification scope

The PDF retains the existing identity code, UUID, QR, microtext, watermarks, signature and stamp. It adds numbered evidence references and page numbers. The existing QR resolves a **public account profile**, not a signed document snapshot. The editor, PDF and verification detail page state that this does not certify professional competence or the integrity of a specific PDF version. Private profiles cannot be verified publicly. Project counts on the verification page represent current platform activity and may differ from a curated portfolio.

Do not describe graphic marks as cryptographic proof. Verifying an exact issued version would require a separate server-issued immutable document record and verification flow.

## Checks

- `npm run test:portfolio`: suggestion evidence, negation, confirmation/selection, malformed drafts and actual RO/EN PDF rendering with long content and real assets.
- `npx tsc --noEmit`
- Targeted ESLint on the changed components/model.
- Browser smoke checks should cover RO/EN, mobile/desktop, empty/error states, reordered/removed projects, confirmation, variant restore, locale/account isolation and invalidated previews.

Set `PORTFOLIO_TEST_OUTPUT` to a local directory when running the tests to retain synthetic PDF samples for visual inspection. These fixtures contain no real user data.

With `npm run dev` listening on port 3000, run `node scripts/test-portfolio-browser.cjs` for the synthetic browser smoke test. It intercepts browser-side Supabase reads and translations; it does not write to the remote database. Set `PORTFOLIO_BROWSER` to a Chromium executable if Chrome is not installed at the default Windows path. Screenshots and a sample download are saved under ignored `.tmp/portfolio-qa`.
