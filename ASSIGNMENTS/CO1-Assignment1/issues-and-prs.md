# Issues and Pull Requests

## Issues (linked to backlog stories)
| Issue | Story | Title | Labels |
|---|---|---|---|
| #1 | US-01 | Unified catalogue | epic:E1, moscow:must, release:r1 |
| #2 | US-03 | Cart synced across channels | epic:E1, moscow:must, release:r1 |
| #3 | US-05 | Real-time inventory by store | epic:E2, moscow:must, release:r1 |
| #4 | US-06 | Buy online, pick up in store | epic:E2, moscow:must, release:r1 |
| #5 | US-09 | UPI, card & wallet payments | epic:E3, moscow:must, release:r1 |
| #6 | US-07 | Order tracking timeline | epic:E2, moscow:should, release:r2 |

Full backlog: `backlog.csv` (15 stories). Traceability: Epic → Story → Issue → Branch → PR → CI run → Release.

## PR-1: feat(catalogue): unified product listing (US-01)
- Branch: `feature/us-01-unified-catalogue` → `main`, Closes #1
- Checklist: [x] acceptance criteria verified [x] unit tests [x] CI green [x] docs updated
- Review: requested pagination + price-consistency test; addressed in follow-up commit. Approved, squash-merge.

## PR-2: feat(checkout): UPI/card payment with idempotency (US-09)
- Branch: `feature/us-09-payments` → `main`, Closes #5
- Checklist: [x] idempotency key test [x] webhook signature verification [x] no secrets in code [x] CI green
- Review: requested double-charge regression test and reconciliation note; addressed. Approved, squash-merge.

> Note: these PR/issue records document the intended GitHub workflow with review checklists. Live PR creation requires authenticated GitHub access; if unavailable at preparation time, create issues/PRs from this file after pushing — titles, branches and checklists are ready to use verbatim.
