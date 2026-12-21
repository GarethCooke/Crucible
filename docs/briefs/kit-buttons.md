# Crucible: buttons from site-kit 1.1.0

For Claude Code, Opus 5.5, effort high, ultracode off, one session, opened in
`C:/Development/Projects/Crucible`. Written 2026-12-21 by the orchestrating session (Opus 5.5)
against `master` at `2cf8130` ("Merge pull request #19 from GarethCooke/feat/site-kit-v1").

## Why

On 2026-12-21 garethcooke.com's project pages got raised, filled buttons, and the owner asked
that the subsites use the same style. site-kit 1.1.0 (`285c93a`, tag `v1.1.0`, pushed) carries
them as `.kit-button` and `.kit-button--primary`. This site takes 1.1.0 and uses them.
**No words change.** If the work needs a new word, stop and report. **This session does not
merge.**

## Git

1. Run `git fetch origin` and `git status`. `origin/master` must be `2cf8130`, and nothing may be
   uncommitted apart from the untracked `.claude/settings.local.json`. If either is not so, stop
   and report.
2. Branch `feat/kit-buttons` from `origin/master`. Commit this brief, untracked, unedited, in a
   `docs(briefs):` commit first.
3. Build the site before changing anything, as `docs/briefs/site-kit-v1.md` did, and keep the
   output.

## The rule

- **Plain command buttons and button-shaped links take the kit's classes.** That means `<button>`s
  that do one thing, and links drawn as buttons, including a plain command inside an interactive
  figure, such as a Run or Reset.
  - A page's one main destination or action is `kit-button kit-button--primary`. There is at
    most one per page.
  - The rest are `kit-button`.
- **Left as they are:**
  - pickers and toggles with a pressed state;
  - tabs, `TopNav` and its links;
  - links in running text and in tables;
  - the findings cards.
- Keep the labels and their arrows.

## What changes

1. **Take 1.1.0.**
   - Run `npm --prefix C:/Development/Projects/site-kit run vendor -- <this repo>/site/vendor/site-kit v1.1.0`.
   - Then run the same with `--check`, which must report CURRENT and unedited.
2. **List every element drawn as a button** in `site/src`: `globals.css`, `RadixSort.tsx`, the
   post pages, the home page, methodology and any others. Apply the rule to each. Give the list,
   with each one's verdict, in the summary.
3. **Remove** any of this site's own button styles that nothing uses afterwards.

## The commit

```
feat(site): buttons from site-kit 1.1.0

Button-shaped links and plain commands now use site-kit 1.1.0's
.kit-button and .kit-button--primary: raised, filled and 44 px tall,
with a hover and a focus ring, as on garethcooke.com's project pages.
Pickers, tabs, the navigation and text links are unchanged. No words
change.

docs/briefs/kit-buttons.md is the brief.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

## Checks

1. The build passes, and the vendor check reports CURRENT.
2. Every converted element is at least 44 px tall and keeps its label. No page has more than one
   primary.
3. Nothing is wider than the window at 320, 390 and 768 px, on every page touched.
4. Screenshots before and after of every page with a converted element, at 1280 and 390 px, dark
   and light.
5. Push `feat/kit-buttons` and open a pull request against `master`. Do not merge.
