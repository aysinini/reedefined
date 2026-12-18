# Reedefined 2.0 release checklist

## Implemented
- Editorial page redesigns, branded covers, reading progress, contributor portraits and studio.
- Mobile navigation on homepage, newsstand, discover, profile and dashboard (EN/DE/TR).
- Shared motion duration/easing tokens and reduced-motion handling.
- Static syntax check: classic inline scripts in eight redesigned HTML pages and mobile-navigation.js parsed without syntax errors. This is not a browser or integration test.

## Premium assets — not purchased
- Evaluate Canela or Editorial New for display, Suisse Int'l or existing system sans for UI. Confirm Turkish/German glyph coverage, web traffic, native app embedding and license cost before buying.
- Prefer contributor-owned images or commissioned artwork. Stocksy and Death to Stock are candidates; verify editorial/commercial and app rights, attribution, renewal and cost.
- Current fonts and original geometric covers remain in place. Do not invent author portraits.
- Use optimized responsive WebP/AVIF where appropriate, preserve originals and captions, avoid autoplay audio.

## Release gates — pending
- Verify actual hosting deployment and cache behavior.
- Safari/iOS, Chrome/Android and desktop responsive tests, keyboard navigation, contrast, reduced motion.
- Verify login, reader/contributor routing, follow, search, draft save, preview, publication, moderation, reports, translations, comments, magazine navigation, puzzles and sharing.
- Verify image rendering and mobile navigation overlap with dialogs.
- Resolve moderation fail-open and direct-write bypass tracked separately; no production database changes in design work.
- Confirm asset licenses and explicit purchase authorization before spending.
