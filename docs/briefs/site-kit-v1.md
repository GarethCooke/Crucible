# Tokens from site-kit 1.0.0, and running text at its measure (crucible.garethcooke.com)

For Claude Code, Opus 5.5, effort medium, ultracode off, one session, opened in
`C:/Development/Projects/Crucible`. Written 2026-12-16 by the orchestrating session (Opus 5.5)
against `Crucible` `master` at `dcfd994`.

## Why

The owner put the estate's tokens and reading layout in one private repo,
`GarethCooke/site-kit` (`C:/Development/Projects/site-kit`). Each site commits a copy of a
tagged release under `vendor/site-kit/`. The kit's values are garethcooke.com's.

This site's copy had drifted from them, so three values change on screen:

| Variable | Theme | Now | From the kit |
| --- | --- | --- | --- |
| `--text-muted` | dark | `#435270`, 2.39:1 on the card, below AA | `#7585a8`, 5.05:1 |
| `--text-muted` | light | `#64748b` | `#5b6b84`, 4.79:1 |
| `--cyan` | light | `#0e7490` | `oklch(48% 0.15 222)`, 5.12:1 |

garethcooke.com raised its muted pair on the owner's ruling of 2026-11-07 (its `ca399d7`); this
change brings Crucible to the same values.

On 2026-12-16 the owner asked that the sites be consistent in width with Touchstone and
garethcooke.com. The shell already is: 1120 px everywhere. Touchstone's milestone L9 adds a
reading measure for running text (the kit's `--measure`, 68ch), so this site takes the same
measure. Charts, tables, code comparisons and the shell stay at full width. He also asked that
every page works on a phone: nothing wider than the window at 320 or 390 px.

No word a reader sees changes. **This session does not merge.** It pushes its branch and opens a
pull request.

## Git

1. Run `git fetch origin` and `git status`. Branch `feat/site-kit-v1` from `origin/master`, which
   must be `dcfd994` ("Merge pull request #18 from GarethCooke/feat/findings-table"). If it is not,
   or there is uncommitted or untracked work other than this brief and `.claude/`, stop and
   report.
2. This brief is `docs/briefs/site-kit-v1.md`, untracked. Commit it unedited with the change.
3. In `site/`, run `npm run build` before changing anything, from a path whose drive letter is
   upper case. Keep the output.

## The changes

1. From `C:/Development/Projects/site-kit`, run
   `npm run vendor -- C:/Development/Projects/Crucible/site/vendor/site-kit v1.0.0`, then
   `npm run vendor -- --check C:/Development/Projects/Crucible/site/vendor/site-kit`, which must
   print `CURRENT`. Never edit the files in `site/vendor/site-kit/`.
2. In `site/src/app/globals.css`:
   - Put `@import "../../vendor/site-kit/kit.css";` directly after `@import "tailwindcss";`.
   - Delete the `:root` and `html.light` token blocks; the kit declares every one of those
     variables.
   - In `@theme`, make each accent and surface value the kit's variable
     (`--color-accent-500: var(--accent-500)` and so on), and set
     `--container-shell: var(--shell)`. Rewrite the shell comment to say the width comes from
     the kit.
   - Change the header comment "mirrors garethcooke.com exactly" to say the tokens come from
     site-kit.
3. `site/src/lib/design-tokens.ts` feeds the charts (`components/charts/theme.ts`). Where it
   repeats a kit value, read it from `site/vendor/site-kit/tokens.mjs`. Chart-only values stay.
   No chart's colours may change except where they repeated a drifted value from the table
   above; list any that did.
4. Measure: running text in `.prose` (posts, `methodology`, `special/measuring-the-gap`) keeps
   to the kit's measure. Add the kit's `kit-flow` class beside `prose` where the content is
   rendered, or write the same rule against `.prose` if the MDX wrapper needs it. Paragraphs,
   lists, headings and quotes take the measure. Charts, the code comparisons, tables and the
   findings table do not. The home page's lead text takes it too.
5. Commit with this message:

```
feat(site): take tokens and the reading measure from site-kit 1.0.0

Tokens now come from a release of the private site-kit repo, copied into
site/vendor/site-kit/ and never edited here. Three drifted values move
to garethcooke.com's: dark --text-muted #435270 -> #7585a8 (2.39:1 on
the card, below AA, to 5.05:1), light --text-muted #64748b -> #5b6b84,
and light --cyan #0e7490 -> oklch(48% 0.15 222).

Running text in posts and on the home page keeps to the kit's 68ch
measure; charts, code comparisons and tables stay at the 1120px shell.

docs/briefs/site-kit-v1.md is the brief.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

## Checks

1. `npm run build` passes in `site/`.
2. Colours: the computed tokens on `<html>`, dark and light, equal the kit's. The only
   differences from `origin/master` are the three in the table. Put the table in the report.
3. Measure: at 1280 px, on every post, a paragraph is no wider than about 730 px, and the widest
   chart is still 1072 px. Put the numbers in the report.
4. Phones: at 320, 390 and 768 px, nothing is wider than the window on the home page, every
   post, `methodology` and `special/measuring-the-gap`. Code comparisons and wide tables scroll
   inside their own box.
5. Screenshots at 1280 and 390 px, dark and light, of the home page and one post, saved under
   `mobile-screenshots/site-kit-v1/`.
6. Push `feat/site-kit-v1` and open a pull request against `master`. Do not merge.
