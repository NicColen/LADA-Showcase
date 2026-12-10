[LADA](../../README.md) / [Laboratory workflows](../routes/laboratory-workflows.md) / Showcase plan

# Laboratory workflow showcase plan

**Status: planned; recording and player implementation are deferred until the laboratory interface refurbishment is ready.** This document defines the story and evidence to prepare. It does not report completed interface changes or passed checks for a future tour.

The route will explain how one sample moves from coordinated assignments to reviewed analysis evidence. Its primary audience is CS and IT reviewers interested in data modelling, state transitions, concurrency and usable operational software. It remains part of the single LADA showcase repository, alongside [ML dataset integrity](../routes/ml-data-integrity.md) and [quotation and approval automation](../routes/quotation-approvals.md).

## Story and fixture

Use the fictional North Inlet Survey and follow sample **NI-04-S01** at East Pier. Reuse the established distinction between one sample and its two containers: a 250 mL glass container for pH and conductivity, and a 500 mL plastic container for turbidity. Surrounding samples can establish the assignment context without changing the focal sample's identity.

Prepare synthetic coordinator, collector, receiving staff, analyst and reviewer roles. Keep sample, location, container, assignment and submission identifiers consistent between scenes. Prepare a normal path and a separate returned-submission example so the audience can distinguish successful progress from a correction cycle.

Use fictional locations, people, organizations, values, timestamps and original-record documents. Capture from a resettable demonstration environment. Review frames, downloadable files and metadata for real laboratory records, contact details, credentials and local paths before adding assets to the public repository.

## Proposed storyboard

Aim for a short overview with individually selectable scenes. Put deeper edge cases in engineering notes so the main sequence stays understandable. The states below are capture targets to verify against the refurbished application; they are not assertions that the current tour demonstrates them.

| Scene | Role and action | State to make visible | Evidence to prepare after refurbishment |
| --- | --- | --- | --- |
| 1. Coordinate the assignments | A coordinator schedules sampling and analysis assignments and inspects their relationship. | Responsible staff, time windows and the link between sampling and its downstream analysis work. | Before/after schedule captures; a checked assignment change; a separate conflict or stale-edit example for the engineering notes. |
| 2. Configure the locations | A coordinator configures East Pier within the survey. | The location record and its association with the planned work. | A saved configuration and its appearance in the sample-planning interface. |
| 3. Plan the samples | A planner specifies the expected sample, tests and containers at East Pier. | One sample with two separately identifiable containers and the intended tests. | The saved plan and a cross-check that later screens preserve its identifiers and relationships. |
| 4. Collect in the field | A collector records the collection time and each container's condition, then confirms collection. | The shared sample context and the individual container confirmations. | Mobile before/after captures showing which action was saved. |
| 5. Receive at the laboratory | Receiving staff identify the delivered material and record reception. | Collected material distinguished from material received by the laboratory. | The reception action and resulting state; the same sample and container identifiers as the field scene. |
| 6. Trace a container | Staff inspect the glass container and its associated tests. | The connection from location and sample to the physical container and analysis assignment. | A focused detail view that makes the relationship readable without opening unrelated records. |
| 7. Work on the analysis | An analyst opens the assigned work in the analysis workbench. | The relevant samples, received containers, testing context and outstanding actions. | A workbench capture and an interaction check for selecting the intended analysis and material. |
| 8. Submit the evidence | The analyst submits results and the corresponding original records. | Separate submission states, the submitted sample set and the version under review. | Submission captures and checks for version creation and the required review state. |
| 9. Review and revise | A reviewer returns a submission; the analyst revises and submits a new version. | Earlier feedback remains attached to the earlier version; the new version requires its own decision. | A short correction cycle and a comparison of version history with the current review state. |

Confirm the implemented permissions and transitions before scripting each role. If a proposed state or interaction is unavailable, revise the demonstration or address it through a separately tested application change before capturing it. Do not simulate an unimplemented success state in the public replay.

## Refurbishment dependencies

Before producing new assets, settle the layouts and navigation for assignment scheduling, location configuration, sample planning, collection, reception, container details, the analysis workbench and submission history. Agree on the names used across those screens so a viewer can follow one record without learning different labels for the same object.

Give each screen a clear current assignment or sample, status and next action. Confirm that dense schedules and tables remain usable on supported widths. Choose desktop captures for planning and analysis, with mobile captures where collection and reception benefit from them. Record both English and Simplified Chinese checks if both remain supported; choose one presentation language for a coherent first tour.

Retain the existing survey replay as a reference while this work is pending. Do not describe its selected laboratory scenes as the completed dedicated tour, or replace established links before a replacement has been verified.

## Evidence required before release

These are future acceptance checks, not current test results:

- Run the relevant application checks against the exact revision being captured. Exercise the full planned sequence from sampling and analysis scheduling through location and sample planning, collection, reception, container lookup, workbench use and submissions.
- Check role permissions, persistence after reload and identifiers at each handoff. The same sample and container must remain traceable through collection, reception and analysis.
- Verify the engineering cases described in the route: conflicting or stale booking edits, generated analysis plan uniqueness and rollback, preservation of independently changed schedules, and review tied to the submitted version. Record which cases actually ran; do not infer coverage from a broad green status.
- Check the refurbished interfaces in English and Simplified Chinese at the existing desktop and mobile widths of 1440, 390 and 320 CSS pixels, adapting task assertions to the final design.
- Check the public replay separately: scene links, playback controls, keyboard access, reduced motion, readable captions, image loading and desktop/mobile layout. A working replay does not establish application correctness.
- Review the final synthetic assets and update [validation notes](../validation.md) with the checked revision, run date, scope and known limitations. Add any new evidence without presenting the earlier recorded checks as validation of the new layout.

## Delivery sequence

1. Complete the application layout refurbishment and confirm the scene-to-screen mapping.
2. Build and verify the synthetic fixture and workflow checks on the selected application revision.
3. Capture the nine scenes, write concise captions and prepare supporting engineering notes.
4. Implement the dedicated laboratory replay within this repository and verify its playback and links.
5. Change the [laboratory route](../routes/laboratory-workflows.md) from planned-tour status to a direct demo entry point, with its updated validation record.

Quotation preparation remains its own route. Species review and dataset release integrity remain the ML route. The laboratory story links to them where useful while concentrating on the sample-to-submission workflow.
