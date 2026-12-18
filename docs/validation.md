[LADA](../README.md) / Validation

[ML dataset integrity](routes/ml-data-integrity.md) · [Laboratory workflows](routes/laboratory-workflows.md) · [Quotation and approvals](routes/quotation-approvals.md)

# What can be checked from this repository

The showcase contains the [North Inlet Survey film](https://niccolen.github.io/LADA-Showcase/), detailed tours, a runnable split audit and engineering notes. The audit has its own tests and GitHub Actions workflow. Application behavior described in the tour and notes is supported by a separate, private codebase; its verification record is summarized below.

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

The [North Inlet Survey film](https://niccolen.github.io/LADA-Showcase/) runs for 3 min 16 s at 1920 × 1080 and 25 frames per second. It shows the LADA interface using fictional records and AI-generated bird photos. The target suggestions and confidence scores are simulated. The [release sequence](https://niccolen.github.io/LADA-Showcase/#release) shows how a reviewer can exclude one classification crop while keeping its detection box.

The [interactive screen replay](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html) uses captured states and illustrated birds. Neither player submits changes to the application. The standalone audit lets readers run the grouping and split rules on their own data.

The probability calculation in the example assumes independent random split assignment. It is not a measured leakage rate or model result. Grouping can enforce known relationships while leaving unknown identities, recurring backgrounds and site correlations unresolved. The [evaluation limits](engineering.md#evaluation-limits) explain what a broader study would need to investigate.

[Inspect the algorithm](../example/encounters.py) · [Read the engineering notes](engineering.md) · [Explore the survey](tour.md)

## Scheduling tour

The [23-step recording](https://niccolen.github.io/LADA-Showcase/scheduling/) follows two fictional East Pier visits in the English LADA interface. The planner shows the compact AM/PM schedule. The timeline shows when overlapping project windows become a conflict for one crew member. The coordinator splits the work, moves one test round and saves the same finish time.

The recording runs for 6 min 31 s at 1920 × 1080 and 25 frames per second. The [player checks](../tests/scheduling.cjs) verify the MP4 checksum, chapter times, direct links, playback and layout at 1440, 390 and 320 pixels. The public page plays a recording and has no connection to a live scheduling database.

## English USD quotation replay

The eleven-chapter video runs for five minutes at 1920 × 1080 and 25 frames per second. The English interface spans the frame below a 68-pixel band with one numbered caption. Its client, staff and prices are fictional. Each new workspace opens at normal browser size. The camera follows the animated pointer into the relevant controls and moves between nearby fields while they remain readable. The quotation sequence opens with the project brief before moving into test selection and inherited quantities.

The workbook proposes two coastal-water tests. The approved quotation and issued document contain six catalogue tests and one custom test across Coastal water, Water chemistry and Surface sediment. Five water parameters have six tests each. Each sediment parameter has two. The six catalogue rows through Moisture total USD 2,310. Alex adds Sediment ash content directly as the seventh row at USD 85 per site, adding USD 170. The USD 2,480 testing subtotal plus USD 360 for sampling staff, USD 90 for the vehicle and USD 150 for reporting brings the approved total to USD 3,080. Alex selects the assessment report checkbox and enters the fee before submitting the quotation. After approval, Alex opens the document editor. The PDF sequence uses the English **Edited** label from application revision `71a3693` and follows a title change through to the archived PDF.

The fictional salesperson has permission to add custom quotation items. On application revision `71a3693`, the **Add custom item** control appeared in English and Chinese when the profile had that permission. At desktop and phone widths, the button added an editable test row.

The client edition carries the fictional North Inlet Environmental Laboratory letterhead with a bordered **DEMO LOGO** mark at the upper left. Page one carries the revised title “North Inlet Water and Sediment Survey” and all seven approved test lines. Page two itemizes staff, vehicle and reporting charges and shows the USD 3,080 total. The ready preview and issue-history download had identical bytes. The player check compares the distributed file against that issued copy’s SHA-256 digest. [Issued client PDF](../quotation/north-inlet-quotation-usd.pdf)

The [recording plan](plans/quotation-workflow.md) identifies the evidence in each chapter. The [public player checks](../tests/quotation.cjs) exercise each chapter, older shared links, keyboard and touch navigation, video decoding and desktop and phone layout.
