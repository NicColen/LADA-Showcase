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

Open [the interactive demo](../LADA-Demo.html) locally, or run these commands from the repository root with Python 3.10 or newer. The example uses only the standard library.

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

## A baseline for comparison

Suppose each image were assigned independently to training, validation and test with probabilities 0.70, 0.15 and 0.15. For a known group of size *n*, the probability that **at least two partitions** receive images is

```math
P(\text{group crosses splits}) = 1 - (0.70^n + 0.15^n + 0.15^n).
```

For three related images this gives **65.025%**. It includes all combinations of partitions, including train with validation. It is a probability under an illustrative random allocation, separate from the actual five proposed assignments above. It does not estimate model accuracy or the frequency of leakage in a production dataset.

## Implementation

[The Python audit](encounters.py) creates an index keyed by identifier type and value. A graph traversal expands each identifier once, including identifiers shared by many photographs. For *V* images and *E* links, the traversal takes O(*V* + *E*) time. Stable ordering adds O(*V* log *V*) time. The [grouping tests](test_encounters.py) and [scenario tests](test_audit.py) cover conflicting assignments, input order, malformed identifiers and a separate enumeration of the probability calculation.

The example accepts known links and proposed splits. LADA's release workflow also checks duplicates, prior groups, usage rights and class coverage. For new groups, LADA uses a stable assignment within an evaluation cohort. The example takes proposed assignments as input and holds unresolved disagreements for review.
