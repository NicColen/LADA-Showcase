[LADA](../README.md) / Engineering

[ML dataset integrity](routes/ml-data-integrity.md) · [Laboratory workflows](routes/laboratory-workflows.md) · [Quotation and approvals](routes/quotation-approvals.md)

# How LADA preserves the evidence behind a decision

LAMS serves laboratory and field teams through a Django application. PostgreSQL stores the relationships between projects, observations, reviews and releases. Image processing and detector jobs run outside the web request.

This page describes application design. The [standalone Python audit](../example/encounters.py) makes the connected-group and split-decision rules inspectable in this repository. [Validation and scope](validation.md) separates its reproducible checks from the private application's verification record.

```mermaid
flowchart TD
    UI["LAMS web interface"] --> D["Django views and services"]
    D --> L["Projects and laboratory work"]
    D --> S["Species records and review"]
    L --> P[("PostgreSQL")]
    S --> P
    S --> M["Private image storage"]
    P --> W["Background workers"]
    W --> M
    W --> P
```

## The unit of observation

An observation can span several images. Adding up the boxes across those images would count repeat appearances as new birds. LADA stores a headcount on the species record and keeps the geometry for each record and image separately. A box identifies an individual within that view. A confirmed link across views supplies additional evidence of identity.

| Change | What gets updated | What stays available |
| --- | --- | --- |
| A reviewer corrects a species | A linked identification becomes current on approval | The earlier assertion and submitted evidence |
| A reviewer refines a box | A new geometry revision and the editable target | Earlier box revisions and frozen exports |
| A contributor disputes a count | A correction request enters review | The accepted count until approval |
| A reference name changes | Live names can follow confirmed taxon mappings | Original records and release labels |

An approved record keeps its image associations. Reviewers can reconcile counts and geometry in a single transaction. When one frame shows only part of the flock, the recorded field count can exceed the number visible in that frame.

## Dataset releases

### Detection and classification use different examples

**Localization.** A worker runs **RT-DETR R18 or R50** on the full image or adds overlapping tiles for small subjects. The model proposes generic bird boxes. A reviewer can accept a proposal, adjust its geometry or add a missed bird. Geometry revisions preserve the distinction between the original suggestion and the reviewed target. The introductory film simulates proposals and scores.

**Recognition.** A separate [species recognition baseline](https://github.com/NicColen/LAIC-ai) uses a frozen **BioCLIP 2 ViT-L/14** image encoder. It compares a normalized nearest-centroid classifier with a regularized linear probe on individual crops. Fitting the feature center on training crops keeps validation and test images out of that estimate.

**Paired export.** Consider one reviewed scene containing three birds of one species and two of another. A detector can receive one scene with five boxes in COCO format. If all five individuals qualify, the classifier receives five crops with a class distribution of three and two. A distant bird may remain a detection target even when the crop lacks detail for classification.

The worker maps each reviewed rectangle to the orientation-corrected original before cropping and resizing. All derived crops inherit the scene’s split. The manifest records the source, annotation revision, preprocessing recipe and file checksums. Later edits affect working records and future releases.

### Group related images before allocating splits

The release planner uses union–find to compute connected components over scenes linked by survey encounters, confirmed individual identities, image duplicates and prior evaluation groups. Exact file and pixel matches, near-duplicate checks and recorded identities address different routes by which related content can recur. A link can extend through another image even when the endpoints have no direct match.

| Evidence | Release consequence |
| --- | --- |
| A previous release fixed a group in test | Keep that assignment when considering additional linked images. |
| A scene has system verification only | Restrict its use to training. Detector output never sets a human-verification flag. |
| A training-only scene joins a protected test group | Stop the conflicting allocation for review. Keep the earlier release intact. |
| A species has fewer than three groups or lacks coverage in a partition | Flag the coverage gap for inspection. |

A detector finding no boxes does not establish that a scene is empty. Eligibility also depends on source permissions, review status and resolved taxonomy. A high image count can coexist with weak evaluation coverage.

### When two uploads have the same pixels

Two survey teams can upload the same frame under different filenames. A byte comparison may miss a copy saved with different file metadata. LADA also hashes the dimensions and decoded RGB pixels after applying image orientation. For a pixel match, the release compares the taxon, box coordinates, label and classification eligibility of every annotation, independent of annotation order.

| Evidence for the two uploads | Export decision |
| --- | --- |
| Identical pixels and matching annotations | Export one scene and its eligible crops. Retain both source records in the manifest and mark the duplicate with `duplicate_of`. |
| Identical pixels and matching boxes, but only one record permits a classification crop | Block the release until the conflicting evidence is reconciled. Silently choosing either record could change the training data. |
| Visually similar frames with different pixels | Keep qualifying near-duplicates in the same partition. Both may contribute images. |

**Finding similar frames.** A 64-bit difference hash describes local brightness changes in a small grayscale view. LADA divides the hash into five disjoint bands. If at most four bits differ, at least one band must match exactly. Shared bands yield candidate pairs. The full Hamming distance then determines whether the pair meets the four-bit threshold.

The guarantee applies to that hash threshold. A shared band alone says little about the images, and even a close hash cannot establish the identity of a bird. In a collection full of similar frames, many pairs can still require comparison.

### What survives a new release

The release builder combines current evidence with earlier group assignments in the same evaluation cohort. If two photos were frozen together and someone later gives their encounters different names, the saved relationship still keeps the photos together. If new evidence joins two groups that were frozen in different partitions, the release stops for review.

For a new group with no protected assignment, a stable hash of the cohort and group selects a bucket. The allocation targets 70% training, 15% validation and 15% test before restrictions. Whole groups vary in size, so the image counts can deviate from those proportions. Scarce classes are flagged for inspection.

The standalone [CSV audit](../example/README.md#audit-a-csv-file) starts with explicit identifiers and proposed partitions. It checks connected groups, protected assignments and training restrictions. It leaves image decoding, similarity search, licensing checks and cohort allocation to the application. In the audit, an unprotected group with conflicting proposals is held for review.

### Evaluation limits

Grouping protects against recorded relationships. It cannot rule out an unrecognized bird, a recurring background or correlations across nearby survey sites. A study of generalization to new locations would need a site-based holdout and a review of species coverage in that holdout. The example reports split decisions and a theoretical baseline. It includes no model performance estimate.

## Laboratory data model

Suppose the lab offers two methods, M1 and M2, for a parameter P. M1 accepts instruments of type T. A contract chooses M1 and assigns device T7.

| Question | Stored relationship |
| --- | --- |
| Which methods are available for P? | Active parameter and method pairings in the capability catalogue |
| Which equipment can support M1? | Method and compatible instrument types |
| Which device did this project choose? | The contract’s parameter, selected method and assigned instrument |

The extra joins preserve the difference between available choices and historical project selections. A useful regression case changes the selection to M2, which requires a different instrument type. T7 must not carry over silently.

## From a sampling plan to analysis

Suppose a coordinator plans a survey whose samples need both routine laboratory analysis and ecological analysis. Saving the sampling package creates the required downstream analysis packages and initial working groups for work that has not already been assigned. The generated plans belong to the same contract workflow as their source.

| Event | Result |
| --- | --- |
| The planner and periodic generator reach the same source together | Contract locks and a database uniqueness constraint allow one generated package per source and analysis type. |
| Creating the second analysis package fails | The transaction rolls back the generated pair. A retry starts from the saved state. |
| The coordinator changes the workflow's required finish | Generated packages still using the previous finish inherit the new value. A separately rescheduled package with a different finish keeps it. |
| A later workflow is planned while the first remains open | Planning is available, but operational actions wait for the preceding workflows to complete. An empty workflow stays open. |

These rules connect automation to editable plans. The source relationship records why an analysis package exists; the saved schedule distinguishes an inherited deadline from a different finish chosen by a coordinator. The private source includes regression cases for concurrent generation, rollback, retained manual schedules and sequential handover. [Validation](validation.md#private-application-verification) describes the scope of the reported check run.

## Versioned approval

A quotation revision prevents an older browser tab from overwriting a newer edit. An approval digest binds the decision to the reviewed quantities, charges, method descriptions and applicable prices. A change to a bound input invalidates the approval. PostgreSQL locks protect the catalogue inputs during verification and PDF generation.

The print editor keeps wording and layout in a separate draft. ReportLab renders the PDF and PDF.js displays the preview. Issuing the document archives those exact bytes. Reopening that edition therefore preserves the approved figures and layout even after the template changes.

The laboratory applies versioning to a different problem. Results and original records have separate delivery and review states. A new submission starts a new review. The [laboratory screen](../assets/result-review.png) shows why a single completion flag would hide missing work.

## Booking changes

A coordinator can move a crew and transfer an assignment in one save. The server locks affected records, checks the submitted revisions and validates the resulting subgroup intervals inside a single PostgreSQL transaction. It checks a person’s actual bookings. A package can extend past noon while a member’s shift ends at noon, leaving that person available for a second shift starting then.

For the timeline save, an overlap between two bookings that both require travel blocks the batch. A stale revision also rolls back the changes. If the browser retries a successful request after a lost response, the server recognizes the same user, request ID and payload digest. Reusing that ID with changed content raises a conflict.

The [timeline](../assets/staff-schedule.png) presents assignments by person and the [Gantt chart](../assets/package-schedule.png) by project.

## Access and interaction

Viewing a catalogue item, amending an identification, reviewing it and accessing sensitive originals are distinct actions. Server-side checks enforce the scope of each action. Access to a linked observation does not automatically open the project’s business records.

Nested editors save independently so a change in one panel leaves another draft alone. The interface loads bounded result sets and updates the affected region. Expensive media processing runs in background jobs.

[Follow the screen tour](tour.md) · [Inspect the standalone tests](../example/test_audit.py) · [Validation and scope](validation.md)
