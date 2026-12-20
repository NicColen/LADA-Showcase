[LADA](../../README.md) / Laboratory workflows

# Reliable laboratory workflows

**[▶ Watch the scheduling tour · 6 min 31 s](https://niccolen.github.io/LADA-Showcase/scheduling/)**

Can Kai stay at East Pier until 17:00 if Ada needs to be at another site by noon? Watch a coordinator plan two visits for the North Inlet Survey and resolve the conflict without moving either project.

### Part 1 · Scheduling

| Jump to a step | What to watch |
| --- | --- |
| [0:00 · Plan the visit](https://niccolen.github.io/LADA-Showcase/scheduling/#package-planner) | Choose tests, a sampling round, staff and a crew lead. |
| [1:17 · Group the crew](https://niccolen.github.io/LADA-Showcase/scheduling/#group-crew) | Select a booking to bring colleagues together, then resize it and zoom in on the handover. |
| [2:27 · Draw a return visit](https://niccolen.github.io/LADA-Showcase/scheduling/#draw-package) | Create a sampling package on the timeline and see the linked lab assignments appear. |
| [4:32 · Check the conflict](https://niccolen.github.io/LADA-Showcase/scheduling/#conflict-check) | LADA checks the hours each subgroup has booked. Overlapping package windows alone can be valid. |
| [5:12 · Give Kai a separate shift](https://niccolen.github.io/LADA-Showcase/scheduling/#draw-subgroup) | Move the second turbidity test to Kai, then retry the same extension. |

[Download the recording](https://niccolen.github.io/LADA-Showcase/scheduling/north-inlet-scheduling.mp4) · [See how the tour is checked](../validation.md#scheduling-tour)

### After scheduling

The interactive screen replay shows [field collection](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#selected) and [laboratory review](https://niccolen.github.io/LADA-Showcase/LADA-Scenes.html#receipt). Follow a sample’s containers to the laboratory, then inspect the submitted result and its review history.

The [next part of the workflow tour](../plans/laboratory-showcase.md) will follow the sample through the remaining stages after the interface update.

For a technical review, the [engineering decisions](#engineering-decisions) explain how LADA coordinates changes, preserves relationships and keeps reviews attached to the right submission version.

## From assignment to submission

The full route follows one synthetic sample through these connected tasks.

| Stage | Workflow question |
| --- | --- |
| Sampling and analysis assignment scheduling | Who is responsible for each assignment, when can it run, and how does analysis depend on sampling? |
| Location configuration | Which locations belong to the work, and how are they referenced by the sample plan? |
| Sample planning | Which samples and tests are expected at each location? |
| Sample collection | What was collected, when, and in what condition? |
| Sample reception | Which collected samples and containers have reached the laboratory? |
| Container tracking | Which physical container belongs to a sample and supplies a particular analysis? |
| Analysis workbench | Which assigned work and received material does the analyst need to act on? |
| Submissions and review | Which version of the results and original records is awaiting a decision? |

The [laboratory showcase plan](../plans/laboratory-showcase.md) defines the future scenes and the evidence needed before recording them. It is a plan for the next demonstration, not a claim that those scenes are already available.

## Engineering decisions

| Problem | Design to inspect | Evidence available now |
| --- | --- | --- |
| Several assignment changes must succeed together | Lock affected rows, check revisions and validate final subgroup bookings in one transaction. A request ID and payload digest prevent duplicate commits on retry. | [Booking changes](../engineering.md#booking-changes) and [schedule screens](../tour.md#quotations-and-scheduling) |
| Sampling creates downstream analysis work | Enforce uniqueness by source and analysis type. Propagate inherited deadlines while preserving independently edited schedules. | [From a sampling plan to analysis](../engineering.md#from-a-sampling-plan-to-analysis) |
| Available methods change while projects retain earlier selections | Separate current capabilities from the method and instrument selected for a project | [Laboratory data model](../engineering.md#laboratory-data-model) |
| A new submission must not inherit an earlier review | Track results and original records separately and attach review to the submitted version | [Versioned approval](../engineering.md#versioned-approval) and [submission history](../tour.md#laboratory-review) |

In the existing synthetic example, sample **NI-04-S01** has two containers with different test assignments and condition notes. The laboratory screen then shows received material, results awaiting review and original records still due. [Follow that example](../tour.md#collection-and-laboratory-review).

## Evidence and scope

The public replay presents captured application states with synthetic records. It cannot change a schedule, receive a container or submit results to the application. The operational Django and PostgreSQL application remains private.

[Validation and scope](../validation.md#private-application-verification) describes the application checks and their limits. Each new recording will need fresh verification of the screens it covers.

[ML dataset integrity](ml-data-integrity.md) · [Quotation and approval automation](quotation-approvals.md) · [All three routes](../../README.md)
