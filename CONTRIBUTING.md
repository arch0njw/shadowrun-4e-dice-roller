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
