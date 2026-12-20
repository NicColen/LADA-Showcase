[LADA](../../README.md) / ML dataset integrity

# Keep related images together as a dataset changes

Two photographs of a flock can yield five boxes, three individuals and just one encounter. An image-level split can put repeated views of the same bird on both sides of an evaluation. LADA assigns connected groups of images together and carries their assignments forward as the dataset grows.

**[▶ ML dataset integrity · 6 min 41 s](https://niccolen.github.io/LADA-Showcase/ml/)**

A field log links a bird in a new image to a bird in a protected test image. Check [source permissions](https://niccolen.github.io/LADA-Showcase/ml/#external), [group the encounter](https://niccolen.github.io/LADA-Showcase/ml/#encounters) and [follow the identity across visits](https://niccolen.github.io/LADA-Showcase/ml/#earlier). See [why the release stops](https://niccolen.github.io/LADA-Showcase/ml/#blocked) and how the team [freezes the corrected dataset](https://niccolen.github.io/LADA-Showcase/ml/#freeze).

**[▶ Species workflow · 6 min 16 s](https://niccolen.github.io/LADA-Showcase/ml/workflow/)**

Start with the batch upload, [review the species identification](https://niccolen.github.io/LADA-Showcase/ml/workflow/#queue) and [draw the third bird’s box](https://niccolen.github.io/LADA-Showcase/ml/workflow/#draw). In a separate practice scene, [label two species together](https://niccolen.github.io/LADA-Showcase/ml/workflow/#mixed-start). Back in the survey, [trace an individual crop](https://niccolen.github.io/LADA-Showcase/ml/workflow/#individuals) to the approved observation.

Both videos use AI-generated images and fictional survey records. The field log supplies the identity link. The release contains five detection boxes and four classifier crops, with one training image and no validation images. These counts illustrate the export process and cannot establish model performance.

[Try the interactive split audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) without installing anything. For a technical review, [run the Python example](../../example/README.md) or [inspect the implementation](../../example/encounters.py).

## Why five boxes can yield four crops

**RT-DETR** proposes bird locations. A reviewer may confirm the fifth bird’s position while deciding that the crop is too small to identify reliably. The release can retain that bird in the single-class COCO annotations and exclude it from the species classifier’s training set.

The [BioCLIP 2 recognition baseline](https://github.com/NicColen/LAIC-ai) operates on eligible individual crops. Comparing reviewed crops with matched detector crops tests the effect of box placement. A full evaluation must also count birds the detector misses. The tours illustrate data preparation with synthetic examples.

## Try a separate split example

In the standalone audit, A and B share an encounter. B and C share a confirmed individual identity. The three images form one connected group. A's earlier test assignment protects the group. If C has system verification only, the new group is held for review because training-only evidence conflicts with that protected assignment.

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

In the interactive screen replay, [inspect the same three birds across two views](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#view-b) and [open the dataset scenes](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#targets). The Python audit runs independently of the replay.

[Laboratory workflows](laboratory-workflows.md) · [Quotation and approvals](quotation-approvals.md) · [All three routes](../../README.md#choose-a-route)
