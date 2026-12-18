[LADA](../README.md) / Product tour

# North Inlet Survey

## [▶ New LADA film · North Inlet Survey (3:16)](https://niccolen.github.io/LADA-Showcase/)

A field crew photographs a flock at East Pier. One view shows two sandpipers and a wider view shows all three. Follow the team as they prepare a dataset, schedule a return visit and issue a quotation for water and sediment testing.

| Chapter | In the film | Explore the workflow |
| --- | --- | --- |
| [0:04 · Species and ML](https://niccolen.github.io/LADA-Showcase/#species) | Identify the birds, review their boxes and [prepare the dataset for release](https://niccolen.github.io/LADA-Showcase/#release) (0:58). | [ML dataset integrity](routes/ml-data-integrity.md) |
| [1:20 · Scheduling](https://niccolen.github.io/LADA-Showcase/#scheduling) | Book the crew, check for conflicts and move a test to a second shift. | [Laboratory workflows](routes/laboratory-workflows.md) |
| [2:20 · Quotation](https://niccolen.github.io/LADA-Showcase/#quotation) | Look up a test method and rate, add a custom test and edit the wording of the client PDF. | [Quotation and approvals](routes/quotation-approvals.md) |

The film shows LADA with fictional records and AI-generated bird images. The target suggestions and confidence scores are simulated.

## Explore individual screens

[Schedule](#quotations-and-scheduling) · [Collect](#field-collection) · [Review results](#laboratory-review) · [Identify birds](#species-review) · [Prepare ML data](#dataset-preparation)

The [interactive screen replay](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html) includes 16 scenes. Jump to [a booking change](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#extension), [sample collection](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#selected), [review history](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#history), [bird annotation](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#view-b) or [capture groups](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#groups).

**LAMS replay** follows the actual interface as fields change, panels open and a reviewer draws annotation boxes. Pause, drag the timeline, change speed or replay a scene. In View B, select a bird to inspect its box. **Full view** opens the current capture, and **Actual size** shows it at its original resolution.

Switch to [Animation](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html?mode=animation) for a simplified illustration of the same workflow, or [Screens](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html?mode=screens) to browse still images. Devices that request reduced motion start in Screens. Select **LAMS replay** to start playback manually.

Use the left and right arrows to move between scenes. When the timeline has focus, the same keys adjust playback time.

For offline viewing, extract the full repository ZIP. Open [LADA-Tour.html](../LADA-Tour.html) for the film or [LADA-Scenes.html](../LADA-Scenes.html) for the interactive replay.

The replay combines browser captures of LAMS with timed captions, pointer movements and zooms. The frames load by scene and share unchanged image regions. The survey records, bird illustrations and server responses used during capture are synthetic. The public player runs entirely in the browser and cannot save a schedule, approve a result or run a detector. The [five-page PDF](../LADA-Showcase.pdf) offers a shorter overview.

## Quotations and scheduling

**[▶ Watch the scheduling tour · 6 min 31 s](https://niccolen.github.io/LADA-Showcase/scheduling/)**

For a closer look at the staff timeline, [draw a second visit](https://niccolen.github.io/LADA-Showcase/scheduling/#draw-package), [inspect the linked lab work](https://niccolen.github.io/LADA-Showcase/scheduling/#linked-analysis) or [resolve a double booking](https://niccolen.github.io/LADA-Showcase/scheduling/#conflict-check).

The [project schedule](../assets/package-schedule.png) places sampling alongside fieldwork and analysis. The [staff timeline](../assets/staff-schedule.png) shows when the same people move on to other projects.

The North Inlet package has **three samples received** and **two of three tasks complete**. A coordinator can see the outstanding work without treating receipt of the last sample as completion of the project.

![The open sampling package lists its three sites, sample counts, task progress, parameters and assigned staff.](../assets/package-detail.png)

<details>
<summary><strong>Inspect a one-day extension before saving</strong></summary>

The coordinator moves the end of sampling from October 17 to October 18. The pending change retains both times. The coordinator can revert that edit or save the changes after checking the new window. The screenshot stops before saving.

![The pending change shows the original and proposed end times for Inlet water samples.](../assets/schedule-change.png)

[What happens if another planner has edited the booking?](engineering.md#booking-changes)

</details>

<details>
<summary><strong>What happens to an edited quotation?</strong></summary>

Changing approved terms can affect the printed quotation and the contract. LAMS pauses these actions until the revised terms have approval. Returning to the editor keeps the edits available.

<img src="../assets/quote-warning.png" width="290" alt="Mobile warning requesting approval for edited quotation terms before download or contract creation">

</details>

## Collection and laboratory review

### Field collection

Sample **NI-04-S01** reaches the lab in two containers. The field team records one collection time for the sample and a separate condition for each container.

| Container | Assigned tests | Field condition |
| --- | --- | --- |
| 1 · 250 mL glass | Coastal pH and conductivity | Clear, colorless |
| 2 · 500 mL plastic | Turbidity | Sealed, intact |

The collector selects both containers at East Pier. After confirmation, the record preserves the 08:15 collection time and shows the 08:17 confirmation on each container.

<img src="../assets/field-selection.png" width="300" alt="Before confirmation, both containers are selected with the shared time and their own condition notes"> <img src="../assets/field-collection.png" width="300" alt="After confirmation, both containers show Collected, the collector and the time of confirmation">

### Laboratory review

The analyst receives **NI-04-S01 / Container 1** for pH testing. Version 3 of the results covers three samples and awaits lead review. The original records are still due. Changing the tested sample list requires both submissions to be renewed.

![The pH delivery screen shows a received glass bottle from East Pier, pending results and outstanding raw records.](../assets/result-review.png)

<details>
<summary><strong>Why does version 3 need its own review?</strong></summary>

The package lead returned version 2 for a sample reference check. Version 3 uses the same sample list. The earlier feedback remains attached to version 2, and version 3 has no decision yet.

![Expanded submission history showing the returned second version and a new third version.](../assets/lab-history.png)

[How approval follows a version](engineering.md#versioned-approval)

</details>

## Species review

**[▶ Species workflow · 6 min 16 s](https://niccolen.github.io/LADA-Showcase/ml/workflow/)**

Follow the image batch from upload to identification approval, annotation and the species catalogue. [Jump to the two-species exercise](https://niccolen.github.io/LADA-Showcase/ml/workflow/#mixed-start). The dedicated recording uses AI-generated bird images and fictional records.

The [identification queue](../assets/identification-review.png) separates pending, approved and returned submissions. An identification names the species. The observation records how many birds were present, and each image records where the visible birds were.

### Which birds appear twice?

**View A** shows two birds from a field count of three. The selected bird is on the right.

![Two individually boxed Common Sandpipers in a close view. The field count remains three.](../assets/targets-a.png)

**View B** includes the third bird. The bird selected in View A is now in the center. Across both images, the same three birds account for five boxes.

![Three individually boxed Common Sandpipers in the wider view, with Individual 2 selected.](../assets/targets-b2.png)

Inspect the same editor with [the left bird selected](../assets/targets-b1.png) or [the right bird selected](../assets/targets-b3.png). [Open View B](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#view-b) to select the birds directly. The replay shows the reviewer drawing the third box and switching between individuals. A matching number in two unrelated images would be insufficient to establish identity.

<details>
<summary><strong>What if the field record says five?</strong></summary>

In this separate correction example, a contributor proposes changing five to three after spotting the repeated birds. The record keeps its existing count until a reviewer confirms the change. Each image retains its own boxes.

<img src="../assets/count-correction.png" width="290" alt="A mobile correction form proposes changing the recorded count from five birds to three">

[How counts, boxes and corrections are stored](engineering.md#the-unit-of-observation)

</details>

## Dataset preparation

**[▶ ML dataset integrity · 6 min 41 s](https://niccolen.github.io/LADA-Showcase/ml/)**

See how [encounter groups](https://niccolen.github.io/LADA-Showcase/ml/#encounters) and the field log affect the test split, then [inspect the frozen export](https://niccolen.github.io/LADA-Showcase/ml/#freeze). The recording uses AI-generated images and fictional records. The overview below uses a separate sample.

The workbench summarizes a larger set of records than the two illustrations above. It lists four company images, one external image and eight targets. Seven targets have a recorded box and species review. The external Grey Plover target has none.

![Species summary with eight targets, seven reviews and one known capture group for each listed species.](../assets/ml-readiness.png)

**Six reviewed sandpiper targets share one capture group.** They add detail to one encounter. A model tested on another view of that same encounter could benefit from a familiar individual or background.

<details>
<summary><strong>How do later releases keep the same test groups?</strong></summary>

An evaluation cohort preserves the survey’s test groups across releases. The cohort screen shows eight locked evidence items. That number alone does not tell us how many independent encounters are available.

![The North Inlet evaluation cohort lists its study group, checklist and locked evidence.](../assets/cohort.png)

[How LADA checks for duplicate images and related scenes](engineering.md#dataset-releases)

</details>

The [interactive split audit](https://niccolen.github.io/LADA-Showcase/LADA-Demo.html) uses a separate five-photo example. Change the evidence for one image and see how an identity link carries a release restriction across two encounters. The [Python example](../example/README.md) reproduces the decision from a CSV file.

## Check the player

The [Pages workflow](../.github/workflows/pages.yml) tests the staged [film player](../tests/film.cjs) and [interactive replay](../tests/tour.cjs) in Chrome. The replay checks cover all 16 scenes, playback controls, bird selection, full-size viewing, reduced motion and the split audit link at widths of 1440, 390 and 320 pixels.

To repeat these checks with Node.js 20 or later and Google Chrome installed, run the following from the repository root. Playwright Core is only needed for tests.

```sh
npm install --no-save --no-package-lock --ignore-scripts playwright-core@1.62.1
node tests/film.cjs LADA-Tour.html
node tests/tour.cjs LADA-Scenes.html
```
