# LADA · Environmental workflows and ML data integrity

## [▶ New film · LADA in action (3:16)](https://niccolen.github.io/LADA-Showcase/)

[![Play LADA in action. One survey. Many hands. An illustrated sandpiper stands in a tracking frame.](film/intro.svg)](https://niccolen.github.io/LADA-Showcase/)

Follow a coastal survey team as they turn two views of a flock into a reviewed dataset, schedule a return visit and prepare a client quotation in LADA.

[0:04 · Species and ML](https://niccolen.github.io/LADA-Showcase/#species) · [1:20 · Scheduling](https://niccolen.github.io/LADA-Showcase/#scheduling) · [2:20 · Quotation](https://niccolen.github.io/LADA-Showcase/#quotation)

The film uses the LADA interface with fictional records and AI-generated bird photos. The suggested boxes and confidence scores are simulated.

## Choose a route

LADA connects field observations, laboratory scheduling and commercial approvals in one Django and PostgreSQL application. Each route pairs a screen recording with an engineering case study.

| Route | Watch or explore | What it shows |
| --- | --- | --- |
| **1 · ML dataset integrity** | **[▶ ML dataset integrity · 6 min 41 s](https://niccolen.github.io/LADA-Showcase/ml/)**<br><br>**[▶ Species workflow · 6 min 16 s](https://niccolen.github.io/LADA-Showcase/ml/workflow/)** | **Dataset integrity** follows a bird across visits to keep it out of training. **Species workflow** shows how reviewers turn two images into one sighting, five boxes and a catalogue entry. |
| **2 · Reliable laboratory workflows** | **[▶ Watch the scheduling tour · 6 min 31 s](https://niccolen.github.io/LADA-Showcase/scheduling/)** | Plan two East Pier visits, assign the field crew and link the lab tests. See how changing one person’s hours resolves a double booking. |
| **3 · Quotation and approval automation** | **[▶ Watch the quotation tour · 5 min](https://niccolen.github.io/LADA-Showcase/quotation/)** | From capability and unit-price import to a manager's approval and an issued PDF. A fictional USD 3,080 quotation covers seven water and sediment tests, a field visit and the client report. |

[ML case study](docs/routes/ml-data-integrity.md) · [Laboratory case study](docs/routes/laboratory-workflows.md) · [Quotation case study](docs/routes/quotation-approvals.md)

The tours use synthetic records and captured application states. They show the workflow without changing real schedules, approving real results or issuing customer documents. The operational application, original photographs and laboratory records remain private.

## ML dataset integrity

**[▶ ML dataset integrity · 6 min 41 s](https://niccolen.github.io/LADA-Showcase/ml/)**

The unit of assignment is a group of related images. If a new photo links to a bird already in the test set, the earlier assignment constrains the whole group. Follow [image permissions](https://niccolen.github.io/LADA-Showcase/ml/#external), [encounter groups](https://niccolen.github.io/LADA-Showcase/ml/#encounters) and [the field log](https://niccolen.github.io/LADA-Showcase/ml/#earlier) through a blocked release. See [what reaches the frozen export](https://niccolen.github.io/LADA-Showcase/ml/#freeze).

**[▶ Species workflow · 6 min 16 s](https://niccolen.github.io/LADA-Showcase/ml/workflow/)**

Follow two images from batch upload to an approved identification. [Draw the missing box](https://niccolen.github.io/LADA-Showcase/ml/workflow/#draw), [label two species in one image](https://niccolen.github.io/LADA-Showcase/ml/workflow/#mixed-start) and [trace a crop back to its source](https://niccolen.github.io/LADA-Showcase/ml/workflow/#individuals).

**Where the models fit.** LADA uses **RT-DETR** to suggest bird locations. A reviewer can keep a detection box while excluding the crop from species classification. The separate [LAIC-ai recognition study](https://github.com/NicColen/LAIC-ai) uses **BioCLIP 2 ViT-L/14** to encode individual crops. [See how the two tasks share a release](docs/engineering.md#dataset-releases).

Both recordings use AI-generated bird images and fictional survey records. [Try the interactive split audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) or [read the ML case study](docs/routes/ml-data-integrity.md).

## Reliable laboratory workflows

[Part 1 · Scheduling](https://niccolen.github.io/LADA-Showcase/scheduling/) follows one crew from the package planner to the staff timeline. Jump to [grouping the crew](https://niccolen.github.io/LADA-Showcase/scheduling/#group-crew), [creating linked lab work](https://niccolen.github.io/LADA-Showcase/scheduling/#linked-analysis) or [resolving a conflict](https://niccolen.github.io/LADA-Showcase/scheduling/#conflict-check).

The interactive replay includes [sample collection](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#selected) and [laboratory review](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#receipt). The [next part](docs/plans/laboratory-showcase.md) will cover locations, sample planning, collection, reception, container tracking, analysis and submissions. The [laboratory case study](docs/routes/laboratory-workflows.md) explains how LADA keeps assignments and review decisions connected.

## Quotation and approval automation

[Watch the quotation tour](https://niccolen.github.io/LADA-Showcase/quotation/). One field visit covers two sites. The quotation assigns three rounds to each water test and one round to each sediment test. A manager approves the USD 3,080 quotation, then a salesperson edits the wording and issues the client copy on the laboratory’s letterhead.

The first catalogue test supplies its method and rate, and the second inherits the two survey locations. Alex chooses **Add custom item** to enter Sediment ash content as the seventh test at USD 85 per site. The issued PDF lists the USD 170 line and the separately selected USD 150 assessment report. [Quotation case study](docs/routes/quotation-approvals.md)

## Explore individual screens

In the [interactive replay](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html), select a bird in the [wider photograph](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#view-b) or inspect the [dataset checks](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#targets). **LAMS** is LADA’s web interface. The [illustrated guide](docs/tour.md) and [PDF walkthrough](LADA-Showcase.pdf) explain the screens.

For offline viewing, extract the repository ZIP and open [LADA-Tour.html](LADA-Tour.html) for the film or [LADA-Scenes.html](LADA-Scenes.html) for the replay. Keep the folders together.

## For a technical review

| Engineering problem | Design decision |
| --- | --- |
| [Leakage across dataset revisions](docs/engineering.md#dataset-releases) | Compute connected components from encounters, individual identities and duplicate evidence. Reconcile each component with protected evaluation assignments. |
| [Concurrent edits to a staff schedule](docs/engineering.md#booking-changes) | Use revision checks and row locks to validate the proposed subgroup bookings in a single transaction. A request ID makes a repeated save safe to retry. |
| [Reproducing an approved quotation](docs/engineering.md#versioned-approval) | Bind approval to the reviewed terms and price inputs, then archive the exact issued PDF. |

The Python application queues image processing and detector jobs outside the web request. Playwright exercises the JavaScript interface. Development uses ChatGPT and Codex assistance. The [engineering notes](docs/engineering.md) explain the decisions behind the tours. The standalone audit below uses only Python's standard library.

## Split audit

In a survey at dawn and noon, images A and B share an encounter. Images B and C show the same confirmed individual. All three belong to one connected group, although A and C have no direct link.

From a repository checkout, use Python 3.10 or newer:

```sh
python example/encounters.py --input example/survey.csv --json
python example/encounters.py --machine --json
python -m unittest discover -s example -v
```

The first command preserves A's earlier test assignment for A, B and C. The second changes C to system-only verification in the built-in scenario. The audit holds the group for review because training-only evidence conflicts with its protected test assignment. The earlier release remains intact.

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

