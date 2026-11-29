# Contributing

## Commit message guidance

### Format

- Blank line between subject and body.
- Subject line: 50 characters soft target, 72 hard cap.
- Capitalize the subject line.
- No period at the end of the subject line.
- Imperative mood in the subject ("Add", "Fix", "Remove" — not "Added",
  "Fixes", "Adding"). Test: "If applied, this commit will ___."
- Wrap the body at ~72 characters per line.

### Framing

- The subject states what the commit does, not an internal story/ticket
  label.
  - Bad: "JIRA-123: initial scaffold and config"
  - Good: "Add initial npm workspace scaffold"

### Content

- Explain what changed and why this approach was needed — not how (the
  diff already shows how), and not the author's own reasoning process or
  sequencing plan for later work.
  - Bad: "This is a later step; this slice proves the shape first."
  - Good: "This adds rate limiting so a single client can't exhaust the
    login endpoint."
- Don't itemize the diff's own sub-changes once the why is stated — one
  sentence naming the action is enough; the diff shows the specifics.
  - Bad: "Converts existing comments to match: JSDoc on documented
    functions, block-style multi-line comments, and removal of
    design-doc citations and future-looking narration."
  - Good: "Updates existing comments to match new style settings."
- State a claim at the scope it's actually true at. Don't narrow a
  reference to a whole section or system into a specific-sounding
  subset.
  - Bad: "...with house-rule overrides for comment formatting and
    content" (the overrides cover more than comments)
  - Good: "...with house-rule overrides section"
- State reasons positively where possible — what something does, not what
  it doesn't do yet. A negative/non-goal framing is fine only when no
  positive phrasing sets the same necessary boundary.
- Note side effects or other non-obvious consequences a future reader
  would need to know.
- Tooling/config wiring (package manager setup, lint/formatter config,
  etc.) doesn't need a line-by-line breakdown — acknowledge it briefly.
  One sentence is usually enough; use two or three only if one genuinely
  can't carry it. Don't enumerate each config file either way.
- When a file isn't ambiguous among the files touched by the commit, refer
  to it by bare filename rather than its full relative path. Use the
  relative path only when more than one file in the diff shares that name.

### Commit scope (sizing)

- The unit of a commit is the **concept**, not the file and not the line
  count. Don't split a commit because it touches many files. Don't keep a
  commit whole just because the diff is large — a function name refactor
  that changes hundreds of call sites is still one concept, one commit.
- Plan commit boundaries while doing the work, not after the diff already
  exists — think through logical breakpoints up front, the way you'd plan
  steps in a recipe ("combine dry ingredients," "cream egg and sugar"),
  each one a coherent action even though it touches several things.
- Multi-concept commits are sometimes unavoidable (a squash merge
  collapsing a branch's history, or genuinely interdependent work that
  can't land in independently-reviewable pieces). This is a real
  constraint to handle, not a shortcut to reach for when splitting looks
  hard after the fact. When it applies:
  - Subject names the overall deliverable, not an enumeration of its parts.
  - Body groups by concept (one bullet/paragraph per concept), not by file
    and not as one flat paragraph.
  - Each concept's bullet still passes the what+why test on its own, even
    though the subject covers all of them together.

### Metadata

- Issue/PR references go as footer lines at the bottom of the body, not
  woven into prose or the subject (e.g. `Resolves: #123`).

## PR description guidance

Title and Summary follow the same Format and Framing rules as commit
messages (imperative, no story/ticket label). One difference: a PR
description may link the governing design/spec doc as supporting context
— unlike a commit message, a PR has a reviewer who benefits from it —
but the link supplements a real explanation, never replaces one.

### Structure

- **Summary** — what changed and why. Same content rules as a commit
  body: no narration of sequencing, no negatives without a real boundary,
  no restating what the diff already shows.
- **How** (optional) — an abstract thread tying the changes together,
  only when the PR has enough discrete pieces that a reviewer needs help
  seeing how they relate (e.g. an i18n refactor touching many files for
  one reason). Omit for PRs small enough to read without one.
- **Out of scope** (optional) — boundaries the reviewer needs so they
  don't flag deliberately-deferred work as a defect.
- **Test plan** — how the change was verified.
- **Screenshots / demo** (optional) — only for a visible UI change.
- **Impact** (optional) — only the dimensions that actually matter for
  this change (UX, performance, security, maintainability). Omit the
  whole section if nothing is substantial; never fill an irrelevant
  dimension with "N/A."
- **Other notes** (optional) — anything else specific to *this PR* that
  helps the reviewer. Not a dumping ground: an idea unrelated to this PR
  belongs in the project's own notes file, not here.

### Tone

Bullet-structured, at-a-glance — not prose paragraphs.

### Formatting

Don't hard-wrap lines at a fixed width. GitHub renders a single newline
as a real line break, not a soft space, so a manual wrap only looks right
at the exact width it was wrapped for — on any other viewport it breaks
mid-sentence. Write each bullet or paragraph as one unwrapped line and
let the renderer reflow it.

## Code style

Base: [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).

### House rules (overrides and additions)

- **Multi-line comments use a `/* */` block, not stacked `//` lines** —
  the opposite of the base guide's own preference. Open `/*` on its own
  line, prefix each content line with ` * `, close with `*/` on its own
  line.
  - Bad:
    ```
    // First line.
    // Second line.
    ```
  - Good:
    ```
    /*
     * First line.
     * Second line.
     */
    ```
  Enforced by ESLint's `multiline-comment-style: starred-block`.
- **No narrated history in comments.** A comment states the current non-obvious fact
  only — what something is and why it exists now. Not how it got that way, not a past
  bug or version bump that caused it, not an investigation trail. A bare
  "Placeholder for X" is fine; a thesis on future plans is not.
- **No pointers to project documentation unless explicitly requested.**
  A code comment is self-contained. It doesn't cite `design/*.md` or any
  other doc as the explanation — state the fact itself.
