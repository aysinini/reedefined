# Reedefined — Product roadmap

Approved direction: Your Personal Edition. Preserve independent creator publishing and reader-selected contributors.

## Ordered delivery
1. Security: protect admin privileges; enforce moderation server-side; fail closed on provider errors; verify ownership and media checks.
2. Personal Edition: audit existing follow-based issue assembly before changing it; test empty states and language selection.
3. Reading List and archive: inspect existing functionality before adding persistence; ensure per-user access.
4. Contributor analytics and live preview: privacy-preserving metrics and faithful magazine rendering.
5. Editorial assistant: optional suggestions, never silently rewrite or publish.
6. Horoscope and crossword validation: verify astronomical inputs, distinguish interpretation from data, validate puzzle grids and clues.
7. SEO and international discovery: language metadata, canonical URLs, accessible sharing.
8. Premium: evaluate pricing, rights and payment obligations before implementation.

## Design constraints
Libre Baskerville and Inter; monochrome editorial palette; white interior magazine paper; accessible controls and reduced motion. Preserve existing features.

## Release gates
Security changes in separate branch, review and test before production. Verify reader and contributor workflows, EN/DE/TR, mobile and desktop. No paid services without explicit approval. Do not mark deployment or tests complete without evidence.

## Current status
Security draft PR #1 contains partial hardening; server-side publication enforcement and integration tests remain outstanding. No production database changes are authorized by this document alone.
