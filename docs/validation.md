[LADA](../README.md) / Validation

[ML dataset integrity](routes/ml-data-integrity.md) · [Laboratory workflows](routes/laboratory-workflows.md) · [Quotation and approvals](routes/quotation-approvals.md)

# What can be checked from this repository

The showcase contains a runnable split audit, synthetic application screens and engineering notes. The audit has its own tests and GitHub Actions workflow. Application behavior described in the tour and notes is supported by a separate, private codebase; its verification record is summarized below.

## Reproduce the split audit

Use Python 3.10 or newer from the repository root. No additional packages, account or server are required.

```sh
python example/encounters.py --input example/survey.csv --json
python -m unittest discover -s example -v
```

The sample joins A, B and C through an encounter and an individual identity. Their proposed assignments disagree, but A's protected test assignment makes the group's decision `test`. Changing C to system-only verification makes that group require review. The [CSV guide](../example/README.md#audit-a-csv-file) explains the input contract and other cases.

| Evidence | What it checks |
| --- | --- |
| [Grouping and constraint tests](../example/test_encounters.py) | Indirect links, input-order independence, protected split conflicts, training-only restrictions and distinct identifier types. |
| [Scenario tests](../example/test_audit.py) | All four built-in evidence scenarios and an independent enumeration of the illustrative probability calculation. |
| [CSV and command-line tests](../example/test_csv.py) | Multiple individual links, invalid rows, physical line numbers, strict booleans and failure without partial results. |
| [GitHub Actions workflow](../.github/workflows/audit.yml) | Runs the tests on Python 3.10 and compares JSON output from the sample CSV with the built-in survey. |

The [implementation](../example/encounters.py) accepts explicit evidence identifiers and proposed splits. Image decoding, duplicate detection, source permissions, persistent cohort history and dataset exports are application capabilities outside this standalone example. Historical links needed for an audit must be included in its input.

## Private application verification

The following is a reported record for application revision `2211be2`, verified on 7 December 2026. All ten configured GitHub checks passed after merge. The Django and browser jobs use synthetic fixtures and fresh PostgreSQL 18 databases.

| Check group | Scope |
| --- | --- |
| Django and PostgreSQL | System checks, migration consistency and selected regression modules covering workflows, scheduling, regional settings, templates, mailbox and access rules. |
| Mailbox desktop and mobile | Chromium tasks that exercise mailbox behavior at desktop and touch widths. |
| UI layout and interaction | Registered Chromium tasks in English and Simplified Chinese, each at 1440, 390 and 320 CSS pixels wide. Tasks assert outcomes and measure layout and interaction limits. |
| Changed interface coverage | Checks changed templates and first-party JavaScript/CSS against registered task surfaces. The aggregate check requires all six layout runs and this coverage check. |

Each of the six language/viewport combinations ran 136 registered browser tasks. Examples check mobile package-name readability, booking resize controls, preservation of the selected view during time edits, and scheduling navigation. Synthetic screenshots were reviewed alongside task assertions. These counts describe the configured checks, not model evaluations or production usage.

The private source also contains tests for duplicate generation under concurrent requests, transaction rollback after a failed generated plan, preservation of manually changed finishes and workflow execution gates. The concurrent-generation, generated-plan rollback and manual-finish tests are not directly selected by this GitHub workflow; workflow execution and sequential handover tests are selected. The reported result covers the configured modules and registered browser tasks, rather than the entire application suite.

## Interpreting the evidence

The [tour](tour.md) switches between recorded states using synthetic records and illustrated birds. It does not submit changes to the application. Its screens show how a workflow is presented; the standalone audit provides executable evidence for its narrower set of rules.

The probability calculation in the example assumes independent random split assignment. It is not a measured leakage rate or model result. Grouping can enforce known relationships while leaving unknown identities, recurring backgrounds and site correlations unresolved. The [evaluation limits](engineering.md#evaluation-limits) explain what a broader study would need to investigate.

[Inspect the algorithm](../example/encounters.py) · [Read the engineering notes](engineering.md) · [Explore the survey](tour.md)

## English USD quotation recording

The quotation movie was recorded on 10 December 2026 from application revision `65d0aaa` with English quotation-editor localization fixes applied. It follows real operations in an isolated environment with fictional people, projects and independently entered USD prices. The 6 min 7 s video retains continuous application frames at 1920 × 1080 and 25 frames per second; pointer highlights, camera motion and captions make those operations easier to follow.

The recorded workflow includes capability import and manager catalogue approval, quotation drafting and review, wording edits, both PDF preview pages, issuance and issued-document history. State checks after recording confirmed a current manager approval, a USD 1,350 total, one issued edition, and byte-for-byte equality between the final preview and issued PDF. The issued English PDF has two pages.

A capture guard checked visible interface text, input values, selected options and CSS-generated labels at 83 checkpoints. It reported no Chinese text in those inspected surfaces; a separate scan of the PDF text also passed. The quotation editor's **Edited** badge was checked in English at desktop (1440 pixels) and mobile (390 pixels), with no horizontal overflow in either view. The guard's own checks confirmed detection of CSS-generated labels, input values, newly visible text and selected options, while ignoring hidden, offscreen and clipped text and unselected options. These checks describe the recorded path and inspected states, rather than every screen in LADA.

A separate integration preflight exercised 16 application HTTP steps, including repeat issuance without a duplicate edition. Its business changes were rolled back. These checks concern this synthetic quotation workflow; they do not establish production usage or model performance.

The public [video player checks](../tests/quotation.cjs) cover media loading, chapter seeking, play/pause, deep links and desktop/mobile layout. Video playback checks remain separate from the private application's business-state checks.
