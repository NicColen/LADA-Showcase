# LADA · Environmental workflows and ML data integrity

LADA connects environmental laboratory operations with reviewed ecological data. Built with Python, Django, PostgreSQL and JavaScript, its **LAMS** interface supports field teams, laboratory staff and dataset reviewers.

## Choose a route

Three focused views of one application. Start with the engineering problem relevant to your work.

| Route | Problem to explore | Start here |
| --- | --- | --- |
| **1 · ML dataset integrity** | Keep related images together and preserve earlier test assignments as evidence changes. | [Case study and runnable code](docs/routes/ml-data-integrity.md) · [Interactive split audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) |
| **2 · Reliable laboratory workflows** | Coordinate sampling and analysis assignments, then follow samples and containers through collection, reception, analysis and submissions. | [Engineering case study](docs/routes/laboratory-workflows.md) · Dedicated walkthrough planned after interface refurbishment |
| **3 · Quotation and approval automation** | Turn capability and pricing data into reviewed terms and an issued PDF. | [Case study](docs/routes/quotation-approvals.md) · [Watch the quotation demo · 1 min 45 s](https://niccolen.github.io/LADA-Showcase/quotation/) |

**For MLE readers:** begin with the dataset audit, its tests and the limits of known-group protection. **For CS/IT readers:** begin with laboratory workflow state, scheduling conflicts and versioned submissions; the quotation route adds a focused approval and document example.

This repository contains synthetic walkthroughs, engineering notes and a runnable Python example. The operational application, original photographs and laboratory records remain private. The three routes share one project and repository.

Development uses ChatGPT and Codex assistance. Regression tests and task-based browser checks cover changes to laboratory workflows and the interface. Background workers handle image processing and detector jobs; browser checks use Playwright. The standalone audit uses only Python's standard library.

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

## Reliable laboratory workflows

The laboratory route spans **sampling and analysis assignment scheduling → location configuration → sample planning → collection → reception → container tracking → analysis workbench → submissions**. Container identity and status connect the handoffs across these stages.

The [laboratory case study](docs/routes/laboratory-workflows.md) links the current evidence for coordinated booking changes, generated analysis plans and versioned review. A dedicated walkthrough will follow the interface refurbishment. The [storyboard and acceptance plan](docs/plans/laboratory-showcase.md) define its scope; existing survey captures illustrate selected steps and do not yet demonstrate this complete route.

## Quotation and approval automation

[Watch the partner quotation demo · 1 min 45 s](https://niccolen.github.io/LADA-Showcase/quotation/). Methods and prices from a capability spreadsheet fill a fictional CNY 1,200 quotation. A manager approves it, then a salesperson edits the PDF draft and issues the client copy.

The [quotation case study](docs/routes/quotation-approvals.md) connects the demo to catalogue versioning, approval fingerprints and preserved PDF editions.

## Follow the application workflow

The existing [North Inlet Survey tour · 2 min 24 s](https://niccolen.github.io/LADA-Showcase/) gives a broader view of LADA. Follow selected scheduling and laboratory steps, then compare repeated views of three Common Sandpipers before reviewing the dataset evidence.

[![Synthetic North Inlet Survey with three individually boxed sandpipers.](assets/tour-preview.png)](https://niccolen.github.io/LADA-Showcase/#view-b)

Jump to [field collection](https://niccolen.github.io/LADA-Showcase/#selected), [laboratory review](https://niccolen.github.io/LADA-Showcase/#receipt), [species review](https://niccolen.github.io/LADA-Showcase/#view-b) or [ML datasets](https://niccolen.github.io/LADA-Showcase/#targets). These are captured application states with synthetic records. The public replay cannot submit changes to LADA.

The [screen tour](docs/tour.md), [engineering notes](docs/engineering.md) and [PDF walkthrough](LADA-Showcase.pdf) provide more context. For offline use, download and extract the repository ZIP, then open [LADA-Tour.html](LADA-Tour.html) beside the `actual`, `tour` and `assets` folders.

## Validation and scope

The [showcase workflow](.github/workflows/audit.yml) runs **23 Python tests** and checks that the sample CSV produces the same JSON as the built-in survey. Tests cover transitive links, protected-split conflicts, input ordering, malformed CSVs and the illustrative probability calculation.

The private application has separate Django/PostgreSQL and browser checks, including English and Simplified Chinese at desktop and two mobile widths. [Validation notes](docs/validation.md) describe the checked revision and the boundary between the runnable example and the application.

