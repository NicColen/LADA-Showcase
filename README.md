# LADA · Environmental workflows and ML data integrity

LADA is a Django and PostgreSQL application for environmental testing and ecological data. Teams use its web interface, **LAMS**, to prepare client quotations, schedule staff, track samples, review laboratory results and curate wildlife images for machine learning.

**[Watch the main LAMS tour · 2 min 24 s](https://niccolen.github.io/LADA-Showcase/)**  
Follow the North Inlet Survey from staff scheduling and field collection through laboratory review to a reviewed image dataset.

[Watch the partner quotation demo · 1 min 45 s](https://niccolen.github.io/LADA-Showcase/quotation/)  
See how methods and prices from a capability spreadsheet fill a fictional CNY 1,200 quotation. A manager approves it, then a salesperson edits the PDF draft and issues the client copy.  
Demo address · <https://niccolen.github.io/LADA-Showcase/quotation/>

[Try the split audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) · [Run the Python audit](example/README.md) · [Engineering decisions](docs/engineering.md) · [Screen tour](docs/tour.md) · [Validation and scope](docs/validation.md) · [PDF walkthrough](LADA-Showcase.pdf)

This repository contains synthetic product walkthroughs and a runnable Python example of dataset split rules. The operational application, original photographs and laboratory records remain private.

## Two ways to inspect the work

| Focus | Engineering question | Evidence to explore |
| --- | --- | --- |
| ML data engineering | How should related images, prior test assignments and machine-only evidence constrain a new dataset release? | [Python implementation](example/encounters.py), [constraint tests](example/test_encounters.py), [CSV tests](example/test_csv.py) and [release design](docs/engineering.md#dataset-releases) |
| Application engineering | How can a laboratory preserve approvals, coordinate work and reject stale or conflicting edits? | [Workflow sequencing and generated analysis plans](docs/engineering.md#from-a-sampling-plan-to-analysis), [atomic booking changes](docs/engineering.md#booking-changes) and the [screen tour](docs/tour.md) |

**Stack:** Python, Django, PostgreSQL and JavaScript. The application uses background workers for image processing and detector jobs; browser checks use Playwright. The standalone audit below uses only Python's standard library.

Development uses ChatGPT and Codex assistance. Regression tests and task-based browser checks cover changes to laboratory workflows and the interface.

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

## Follow the application workflow

At low tide, an observer counts three Common Sandpipers. A close view shows two; a wider view shows all three. LAMS keeps a **three-bird observation count** and **five image boxes**. Repeated views provide more evidence without creating more birds.

[![Synthetic North Inlet Survey tour with three individually boxed sandpipers and the center bird selected.](assets/tour-preview.png)](https://niccolen.github.io/LADA-Showcase/#view-b)

| Workflow | Decision to inspect |
| --- | --- |
| [Quotation workflow](https://niccolen.github.io/LADA-Showcase/quotation/) · [Review and PDF issuance](https://niccolen.github.io/LADA-Showcase/quotation/engineering.html) · [Scheduling](docs/tour.md#quotations-and-scheduling) | Whether approval still matches current inputs, and whether a proposed team booking conflicts |
| [Workflow sequencing and analysis planning](docs/engineering.md#from-a-sampling-plan-to-analysis) | When downstream work becomes available and how generated plans preserve manual edits |
| [Collection and laboratory review](docs/tour.md#collection-and-laboratory-review) | Which container reached the analyst and whether results and original records both passed review |
| [Species review](docs/tour.md#species-review) | How count corrections, individual boxes and review history stay connected |
| [Dataset releases](docs/engineering.md#dataset-releases) | Which scenes and crops qualify, and how earlier splits constrain a new release |

[Play all 16 scenes](https://niccolen.github.io/LADA-Showcase/) or jump to [field collection](https://niccolen.github.io/LADA-Showcase/#selected), [laboratory review](https://niccolen.github.io/LADA-Showcase/#receipt), [species review](https://niccolen.github.io/LADA-Showcase/#view-b) or [ML datasets](https://niccolen.github.io/LADA-Showcase/#targets). Watch a coordinator change a booking, a collector record the condition of each container and a reviewer draw boxes around individual birds. **LAMS replay** follows these actions on captured application screens with synthetic records. Pause and choose **Full view** to inspect the current frame. The [illustrated animation](https://niccolen.github.io/LADA-Showcase/?mode=animation) and [still screens](https://niccolen.github.io/LADA-Showcase/?mode=screens) are also available.

To explore offline, choose **Code → Download ZIP**, extract the repository and open [LADA-Tour.html](LADA-Tour.html) beside the `actual`, `tour` and `assets` folders.

## Validation and scope

The [showcase workflow](.github/workflows/audit.yml) runs **23 Python tests** and checks that the sample CSV produces the same JSON as the built-in survey. Tests cover transitive links, protected-split conflicts, input ordering, malformed CSVs and the illustrative probability calculation.

The private application has separate Django/PostgreSQL and browser checks, including English and Simplified Chinese at desktop and two mobile widths. [Validation notes](docs/validation.md) describe the checked revision and the boundary between the runnable example and the application.

