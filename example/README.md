[LADA](../README.md) / Dataset audit

# Keeping related photographs in one split

A model can appear to recognize a species when it has learned the background of a particular survey. The split audit starts with two questions. Which images share a confirmed link, and which earlier decisions must a new release respect?

| Photo | Encounter | Individual link | Proposed split | Evidence |
| --- | --- | --- | --- | --- |
| A | Dawn | — | Test | Frozen in the test set |
| B | Dawn | Bird 7 | Train | Same encounter as A |
| C | Noon | Bird 7 | Validation | Same individual as B |
| D | Dusk | — | Train | System-verified scene |
| E | Marsh | — | Validation | Independently reviewed |

A and B share an encounter. B and C share an individual. Together, A, B and C form a connected component even though A and C have no direct link. The test assignment for A applies to the entire group. Photo D has system verification only, so it can enter training only.

## Run the audit

[Try the split audit in your browser](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html). For offline use, open [LADA-Demo.html](../LADA-Demo.html) on GitHub and choose **Download raw file**.

To run the same audit in Python, use these commands from the repository root with Python 3.10 or newer. The example uses only the standard library.

```sh
python example/encounters.py
python example/encounters.py --machine
python example/encounters.py --unlink --machine --json
python -m unittest discover -s example -v
```

| Bird 7 links B and C | Verification of C’s scene | Result for A and B | Result for C |
| --- | --- | --- | --- |
| Yes | Human review | Test | Test |
| Yes | System only | Hold | Hold |
| No | Human review | Test | Validation |
| No | System only | Test | Train |

D stays in training and E stays in validation. A hold pauses the proposed group for review. The previous release remains unchanged. The switch compares two possible sets of evidence for a new release. It cannot undo a link from a frozen release.

## Audit a CSV file

Run the [five-photo fixture](survey.csv) from the repository root. To reproduce a scenario from the browser, download its CSV into the repository root and run the second command.

```sh
python example/encounters.py --input example/survey.csv
python example/encounters.py --input survey.csv --json
```

Use one row per photo in a UTF-8 CSV. Keep the header and column order shown in the fixture. Identifiers are case-sensitive. Whitespace around values is ignored.

| Column | Accepted values |
| --- | --- |
| `photo` | Unique, nonempty photo ID |
| `encounter` | Nonempty encounter ID shared only by photos from the same event |
| `individuals` | Confirmed IDs separated by a pipe, such as `bird-7\|bird-9`. Leave blank if unknown. |
| `proposed` | `train`, `validation` or `test` |
| `frozen` | Earlier split to preserve, or blank if there is none |
| `machine_only` | `true` for system verification only, `false` for human review |

With the fixture, the first group in the JSON output is

```json
{"photos": ["A", "B", "C"], "crosses": true, "decision": "test"}
```

`crosses` reports disagreement among the proposed splits. `decision` also accounts for prior assignments and training restrictions. Even unanimous proposals can produce a hold if they conflict with protected evidence. A hold is a valid audit result. An invalid file exits with status 2 and produces no group results.

The CSV supplies all evidence for that run. Include historical links that must still apply. Use `--machine` and `--unlink` only with the built-in demo. The audit reads the file locally and leaves it unchanged.

## A baseline for comparison

Suppose each image were assigned independently to training, validation and test with probabilities 0.70, 0.15 and 0.15. For a known group of size *n*, the probability that **at least two partitions** receive images is

```math
P(\text{group crosses splits}) = 1 - (0.70^n + 0.15^n + 0.15^n).
```

For three related images this gives **65.025%**. It includes all combinations of partitions, including train with validation. It is a probability under an illustrative random allocation, separate from the actual five proposed assignments above. It does not estimate model accuracy or the frequency of leakage in a production dataset.

## Implementation

[The Python audit](encounters.py) creates an index keyed by identifier type and value. A graph traversal expands each identifier once, including identifiers shared by many photographs. For *V* images and *E* links, the traversal takes O(*V* + *E*) time. Stable ordering adds O(*V* log *V*) time. The [grouping tests](test_encounters.py) and [scenario tests](test_audit.py) cover conflicting assignments, input order, malformed identifiers and a separate enumeration of the probability calculation.

The [CSV tests](test_csv.py) exercise input validation, multi-individual links and the command-line interface. The example accepts known links and proposed splits. LADA's release workflow also checks duplicates, prior groups, usage rights and class coverage. For new groups, LADA uses a stable assignment within an evaluation cohort. The example takes proposed assignments as input and holds unresolved disagreements for review.
