# Agent Instructions

See [CONTEXT.md](./CONTEXT.md) for role and style guidelines.

## Commands

```bash
npm run dev          # Dev server at localhost:4321
npm run build        # Production build
npm run lint         # Check formatting
npm run lint:fix     # Auto-fix formatting
```

## Testing

Start the dev server first, then run tests in a separate terminal:

```bash
npm run test:local
```

When making changes, add or update tests in `tests/` to cover your changes.

## Writing style

English prose — docs, code comments, commit and PR text, issues, user-visible strings —
follows [Simplified Technical English](https://www.asd-ste100.org/) (ASD-STE100): one
meaning per word, active voice, imperative for instructions, simple tenses, one
instruction per sentence (max 20 words), no jargon or metaphor. Code identifiers are exempt.

## Languages (i18n)

The site has two languages. Polish is at the root URLs. English is under `/en/`.

- Put UI strings in `src/i18n/ui.ts`. Add each key to both languages.
- Put page templates in `src/views/`. The files in `src/pages/` and `src/pages/en/` only render a view.
- Put the English version of a post in `src/content/blog/en/<same-file-name>`. Do the same for offers in `src/content/offers/en/`.
- Keep `src/data/cv.json` and `src/data/cv.en.json` in sync.
- To translate a post or an offer, use the `tlumaczenie-artykulu` skill.
