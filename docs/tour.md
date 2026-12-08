[LADA](../README.md) / Product tour

# North Inlet Survey

At East Pier, a team collects water samples and records shorebirds. Follow a glass bottle into the lab or compare two views of a flock before its annotations enter a dataset.

[Schedule](#quotations-and-scheduling) · [Collect](#field-collection) · [Review results](#laboratory-review) · [Identify birds](#species-review) · [Prepare ML data](#dataset-preparation)

**[Launch the interactive tour](https://niccolen.github.io/LADA-Showcase/)**

Choose any chapter or move through 16 views with **Next** and **Back**. On a keyboard, use the left and right arrows. **Full view** opens the complete screen with a zoom control.

For offline use, extract the repository ZIP and open [LADA-Tour.html](../LADA-Tour.html) beside the `assets` folder.

The screens show separate states of the LAMS interface with synthetic data. The tour switches between recorded views. It never saves a schedule, approves a result or runs a detector. The [five-page PDF](../LADA-Showcase.pdf) offers a shorter overview.

## Quotations and scheduling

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

The [identification queue](../assets/identification-review.png) separates pending, approved and returned submissions. An identification names the species. The observation records how many birds were present, and each image records where the visible birds were.

### Which birds appear twice?

**View A** shows two birds from a field count of three. The selected bird is on the right.

![Two individually boxed Common Sandpipers in a close view. The field count remains three.](../assets/targets-a.png)

**View B** includes the third bird. The bird selected in View A is now in the center. Across both images, the same three birds account for five boxes.

![Three individually boxed Common Sandpipers in the wider view, with Individual 2 selected.](../assets/targets-b2.png)

Inspect the same editor with [the left bird selected](../assets/targets-b1.png) or [the right bird selected](../assets/targets-b3.png). [Open View B](https://niccolen.github.io/LADA-Showcase/#view-b) to select the birds directly. These illustrations use prefilled annotations. A matching number in two unrelated images would be insufficient to establish identity.

<details>
<summary><strong>What if the field record says five?</strong></summary>

In this separate correction example, a contributor proposes changing five to three after spotting the repeated birds. The record keeps its existing count until a reviewer confirms the change. Each image retains its own boxes.

<img src="../assets/count-correction.png" width="290" alt="A mobile correction form proposes changing the recorded count from five birds to three">

[How counts, boxes and corrections are stored](engineering.md#the-unit-of-observation)

</details>

## Dataset preparation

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
