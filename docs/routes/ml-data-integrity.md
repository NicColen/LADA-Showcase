[LADA](../../README.md) / ML dataset integrity

# Keep related images together as a dataset changes

**Focus: ML data engineering.** A second photograph of the same bird can cross a train/test boundary even when its filename and encounter differ. LADA connects recorded relationships and checks new evidence against earlier release decisions.

[Try the interactive audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) · [Run the Python example](../../example/README.md) · [Inspect the implementation](../../example/encounters.py)

## Start with one decision

A and B share an encounter; B and C share a confirmed individual identity. The three images form one connected group. A's earlier test assignment protects the group. If C has system verification only, the new group is held for review because training-only evidence conflicts with that protected assignment.

Change C's evidence in the browser, export its CSV and reproduce the result locally. From the repository root, with Python 3.10 or newer:

```sh
python example/encounters.py --input example/survey.csv --json
python example/encounters.py --machine --json
python -m unittest discover -s example -v
```

No additional packages, account or application server are required.

## Inspect the engineering

| Decision | Evidence |
| --- | --- |
| Expand indirect relationships without treating identifier types as interchangeable | [Grouping implementation](../../example/encounters.py) and [constraint tests](../../example/test_encounters.py) |
| Preserve protected assignments and hold conflicting groups | [Four evidence scenarios](../../README.md#split-audit) and [scenario tests](../../example/test_audit.py) |
| Reject malformed input without emitting partial results | [CSV contract](../../example/README.md#audit-a-csv-file) and [command-line tests](../../example/test_csv.py) |
| Connect review, scenes, crops and historical evaluation groups | [Application release design](../engineering.md#dataset-releases) and [recorded dataset screens](../tour.md#dataset-preparation) |

The public example has 23 tests and a CSV/built-in JSON parity check in [GitHub Actions](../../.github/workflows/audit.yml). The [validation notes](../validation.md) distinguish that executable example from the private application's checks.

## Understand the boundary

The audit accepts explicit links and proposed partitions. It does not decode images, detect duplicates, infer bird identities, check source rights or allocate a full dataset. Image decoding, duplicate checks, source permissions and dataset allocation are application capabilities described in the engineering notes. Identity links require supplied evidence. Historical links needed for a run must be present in the CSV input.

Known-group protection cannot eliminate unknown identities, recurring backgrounds or site correlations. This case study provides no model accuracy result or measured reduction in leakage. See the [evaluation limits](../engineering.md#evaluation-limits).

For the review context, [inspect the same three birds across two views](https://niccolen.github.io/LADA-Showcase/#view-b) and then [open the dataset scenes](https://niccolen.github.io/LADA-Showcase/#targets). These synthetic replays illustrate the application; the Python audit is the independently runnable part.

[Laboratory workflows](laboratory-workflows.md) · [Quotation and approvals](quotation-approvals.md) · [All three routes](../../README.md#choose-a-route)
