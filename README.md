# LADA · Environmental testing and ecological data

LADA helps environmental laboratories trace a sample from collection to review and prepare wildlife photographs for machine learning. Field staff, analysts and dataset curators work in the same web interface, **LAMS**.

**[Product walkthrough (PDF)](LADA-Showcase.pdf)** · [Screen tour](docs/tour.md) · [Split audit](#split-audit) · [Python example](example/README.md) · [Engineering notes](docs/engineering.md)

## Split audit

A survey team photographs the same bird at dawn and noon. If one photo enters training and another enters the test set, a model could recognize the individual or the background. LADA follows shared encounters and confirmed identities to keep related images together.

![Five-photo demo. A shares a dawn encounter with B. Bird 7 links B to C at noon, so all three stay in test.](assets/split-audit.png)

<details>
<summary><strong>What changes if only the system has verified photo C?</strong></summary>

**The next release holds all three photos for review.** C can enter training only, and A already belongs to a protected test set. The link through B means neither assignment works for the entire group. The previous release stays intact.

![The same connected group goes on hold when C has system verification only.](assets/release-hold.png)

</details>

<details>
<summary><strong>What if B and C have no confirmed identity link?</strong></summary>

A and B still share an encounter. C is now independent of that group under the available evidence.

| Verification of C | A and B | C |
| --- | --- | --- |
| Human review | Test | Validation |
| System only | Test | Train |

These are alternate inputs for a new release. A link recorded in an earlier frozen release remains protected.

</details>

### Run it locally

1. Open [LADA-Demo.html](LADA-Demo.html), select **Download raw file** on GitHub, then open the saved file in a browser. The demo works offline.
2. Change the evidence for photo C. Select **Download input CSV** to save the five records for that scenario.
3. From a local copy of this repository, run the audit with Python 3.10 or newer. The first command uses the [included sample](example/survey.csv). To check your download, replace `example/survey.csv` with its path.

```sh
python example/encounters.py --input example/survey.csv --json
python -m unittest discover -s example -v
```

The [CSV guide](example/README.md#audit-a-csv-file) covers additional surveys, multiple individual IDs per photo and invalid inputs. The Python example uses only the standard library.

## Inside the laboratory

| Workflow | What the team can check |
| --- | --- |
| [Quotations and schedules](docs/tour.md#quotations-and-scheduling) | Which terms were approved and where the same staff are already booked |
| [Field collection and results](docs/tour.md#collection-and-laboratory-review) | Which container reached the analyst and which original records are still due |
| [Species review](docs/tour.md#species-review) | Why five boxes across two views can represent a flock of three |
| [Dataset releases](docs/engineering.md#dataset-releases) | Which scenes and crops qualify for export and how earlier splits constrain a new release |

### Six annotations, one encounter

The North Inlet workbench lists six Common Sandpiper targets in **one known capture group**. All six have recorded reviews. More annotations improve the description of this encounter, but they add no new encounter for evaluation.

![LAMS workbench showing four company images, one external image, eight targets and seven recorded reviews.](assets/ml-readiness.png)

[How duplicate images are handled](docs/engineering.md#when-two-uploads-have-the-same-pixels) · [How approval follows a version](docs/engineering.md#versioned-approval) · [How booking conflicts are resolved](docs/engineering.md#booking-changes)

## Implementation and scope

LADA uses Django, PostgreSQL and JavaScript. Background workers process images and run detector jobs. The application also supports laboratory capability reviews, equipment purchase and repair approvals, staff messaging and document preparation. Supported interface languages include English and Simplified Chinese.

The operational application, original photographs and laboratory records remain private. The screens use application templates with synthetic data. The browser demo and Python audit run independently and illustrate a subset of the release rules.
