<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Localization (Romanian and English)

For the complete implementation checklist and a copy-ready prompt for new routes/features, read `docs/i18n-page-guide.md` before adding localized pages.

- Every new or changed user-facing string must be available in both Romanian and English. Use the existing locale context and translation helpers in `lib/i18n.ts`; do not add one-off browser translation or leave hard-coded Romanian in JSX.
- Localize page titles, descriptions, metadata, form labels, placeholders, validation/errors, empty/loading/success states, dialogs, accessibility labels, and generated/downloaded content. Follow the existing `lib/localized-metadata.ts` pattern for route metadata.
- For database-backed or user-submitted content, use the existing content-translation API/cache path where supported. Do not call an LLM directly from page render or on every locale toggle; cache translations and key them to the source content/version. For a new content type, first extend the cache/API and document any migration or setup required.
- Before considering a route complete, inspect all its UI states and linked detail views in both locales, including dynamic records; then run the repository's type check/build when appropriate.
