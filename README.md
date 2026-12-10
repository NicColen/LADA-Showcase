# LADA · Environmental workflows and ML data integrity

LADA helps environmental teams prepare quotations, coordinate field and laboratory work, and turn reviewed wildlife observations into datasets for machine learning. **LAMS** is the application's web interface.

## Watch LADA in use

**[▶ Watch the North Inlet Survey · 2 min 24 s](https://niccolen.github.io/LADA-Showcase/)**  
Start with this general application showcase: follow a survey through scheduling, sample collection and laboratory review, then see how wildlife images become reviewed dataset evidence. No installation or development knowledge is needed to watch.

Partner quotation demo · <https://niccolen.github.io/LADA-Showcase/quotation/>

## Choose a route

Each route explores a different part of the same LADA application. Start with a tour, then open the accompanying notes for more detail.

| Route | Watch or explore | What it shows |
| --- | --- | --- |
| **1 · ML dataset integrity** | **[Watch image review and dataset scenes](https://niccolen.github.io/LADA-Showcase/#view-b)** in the North Inlet tour · [Try the split audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) | How repeated views of the same birds stay connected when preparing datasets. A dedicated ML video tour is planned for later. |
| **2 · Reliable laboratory workflows** | **[Watch the current collection and laboratory scenes](https://niccolen.github.io/LADA-Showcase/#selected)** · **[Full workflow tour: planned](docs/plans/laboratory-showcase.md)** | The current survey covers selected handoffs. The full tour will follow scheduling, locations, samples and containers through the analysis workbench and submissions, after the interface refurbishment. |
| **3 · Quotation and approval automation** | **[▶ Watch the quotation tour · 4 min 58 s](https://niccolen.github.io/LADA-Showcase/quotation/)** | From capability and unit-price import to a manager's approval and an issued PDF. A fictional USD 3,080 quotation covers seven water and sediment tests, a field visit and the client report. |

[ML case study](docs/routes/ml-data-integrity.md) · [Laboratory case study](docs/routes/laboratory-workflows.md) · [Quotation case study](docs/routes/quotation-approvals.md)

The tours use synthetic records and captured application states. They show the workflow without changing real schedules, approving real results or issuing customer documents. The operational application, original photographs and laboratory records remain private.

## Reliable laboratory workflows

The laboratory route spans **sampling and analysis assignment scheduling → location configuration → sample planning → collection → reception → container tracking → analysis workbench → submissions**. Container identity and status connect the handoffs across these stages.

A dedicated walkthrough will follow the interface refurbishment. The [storyboard and acceptance plan](docs/plans/laboratory-showcase.md) define its scope; existing survey captures illustrate selected steps and do not yet demonstrate this complete route. The [laboratory case study](docs/routes/laboratory-workflows.md) explains how LADA coordinates changes and keeps review decisions attached to the right submissions.

## Quotation and approval automation

[Watch the quotation tour](https://niccolen.github.io/LADA-Showcase/quotation/). One field visit covers two sites. The quotation assigns three rounds to each water test and one round to each sediment test. A manager approves the USD 3,080 quotation, then a salesperson edits the wording and issues the client copy on the laboratory’s letterhead.

The first catalogue test supplies its method and rate, and the second inherits the two survey locations. For the final sediment test, Alex replaces a catalogue entry with a custom test at USD 85 per site. The issued PDF lists the USD 170 line and the separately selected USD 150 assessment report. [Quotation case study](docs/routes/quotation-approvals.md)

## Follow the application workflow

The [North Inlet Survey](https://niccolen.github.io/LADA-Showcase/) connects the individual stories. In its wildlife scenes, two views of three Common Sandpipers contain five image boxes; LADA keeps the observation count separate from those repeated appearances.

[![Watch the North Inlet Survey: three individually boxed sandpipers in the wildlife review scene.](assets/tour-preview.png)](https://niccolen.github.io/LADA-Showcase/)

Jump to [field collection](https://niccolen.github.io/LADA-Showcase/#selected), [laboratory review](https://niccolen.github.io/LADA-Showcase/#receipt), [species review](https://niccolen.github.io/LADA-Showcase/#view-b) or [ML datasets](https://niccolen.github.io/LADA-Showcase/#targets). The [screen tour](docs/tour.md) and [PDF walkthrough](LADA-Showcase.pdf) offer alternative ways to browse.

For offline use, download and extract the repository ZIP, then open [LADA-Tour.html](LADA-Tour.html) beside the `actual`, `tour` and `assets` folders.

## For a technical review

**MLE readers:** explore the dataset audit, its tests and the limits of known-group protection. **CS/IT readers:** explore laboratory workflow state, scheduling conflicts and versioned submissions; the quotation route adds approval and document-handling evidence.

LADA uses Python, Django, PostgreSQL and JavaScript. Background workers handle image processing and detector jobs; browser checks use Playwright. Development uses ChatGPT and Codex assistance. The [engineering notes](docs/engineering.md) explain the decisions behind the tours. The standalone audit below uses only Python's standard library.

## Split audit

A survey photographs the same bird at dawn and noon. A and B share an encounter; B and C share a confirmed individual identity. All three belong to one connected group, although A and C have no direct link.

From a repository checkout, use Python 3.10 or newer:

```sh
python example/encounters.py --input example/survey.csv --json
python example/encounters.py --machine --json
python -m unittest discover -s example -v
```

The first command preserves A's earlier test assignment for A, B and C. The second changes C to system-only verification in the built-in scenario. That group is then held for review: training-only evidence conflicts with its protected test assignment. The earlier release remains intact.

![Five-photo example linking A and B by encounter and B and C by individual identity.](assets/split-audit.png)

| Evidence in the new release | A and B | C |
| --- | --- | --- |
| B and C linked; C human-reviewed | Test | Test |
| B and C linked; C system-only | Hold | Hold |
| No B–C identity link; C human-reviewed | Test | Validation |
| No B–C identity link; C system-only | Test | Train |

These are alternate inputs for a new release. Historical links that must remain protected need to be supplied to the standalone audit.

[Open the split audit in your browser](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html), change C's evidence and export the input CSV. For offline use, open [LADA-Demo.html](LADA-Demo.html) on GitHub and choose **Download raw file**. The [CSV guide](example/README.md#audit-a-csv-file) covers additional records, multiple individual IDs and invalid inputs.

The audit demonstrates grouping and release decisions. Image decoding, duplicate detection, rights checks and cohort allocation belong to the private application. Its [evaluation limits](docs/engineering.md#evaluation-limits) explain why known-group protection alone does not establish model generalization.

## Validation and scope

The [showcase workflow](.github/workflows/audit.yml) runs **23 Python tests** and checks that the sample CSV produces the same JSON as the built-in survey. Tests cover transitive links, protected-split conflicts, input ordering, malformed CSVs and the illustrative probability calculation.

The private application has separate Django/PostgreSQL and browser checks, including English and Simplified Chinese at desktop and two mobile widths. [Validation notes](docs/validation.md) describe the checked revision and the boundary between the runnable example and the application.

