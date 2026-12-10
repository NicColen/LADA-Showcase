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

## English USD quotation replay

The nine-chapter, 1440 × 900 replay uses captures of the English LADA interface with a fictional client, staff and prices. An animated pointer and camera trace a path across the captured screens. The quotation sequence opens with the project brief before moving into test selection and inherited quantities.

The workbook preview shows pH and conductivity at their own USD prices. On the quotation form, six pH tests at USD 80 and six conductivity tests at USD 120 produce USD 1,200 in testing. The saved quotation records USD 1,350 after the reporting fee. Approval opens the document editor. The PDF sequence uses the English **Edited** label from application revision `71a3693` and follows a title change through to the archived two-page PDF.

The fictional salesperson has permission to add custom quotation items. On application revision `71a3693`, the **Add custom item** control appeared in English and Chinese when the profile had that permission. At desktop and phone widths, the button added an editable test row.

The [issued sample PDF](../quotation/north-inlet-quotation-usd.pdf) is the archived client edition shown in the closing pan. Its bytes match the ready preview and history download. Its SHA-256 digest is `8131f08db46d3610576d5c6ac73af2f78781433d20f78b57b359c1f36923d0a9`.

The [recording plan](plans/quotation-workflow.md) identifies the evidence in each chapter. The [public player checks](../tests/quotation.cjs) exercise each chapter, older shared links, keyboard and touch navigation, video decoding and desktop and phone layout.
