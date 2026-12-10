[LADA](../../README.md) / Laboratory workflows

# Reliable laboratory workflows

A laboratory coordinates people, locations, samples, containers and analysis assignments. Receiving a sample is one milestone; completing its analysis and reviewing the submitted evidence are separate decisions.

**[▶ Watch collection and laboratory review](https://niccolen.github.io/LADA-Showcase/#selected)** in the North Inlet Survey. Follow a sample's containers from the field to the laboratory, then inspect a submitted result and its review history.

**The [full laboratory workflow tour](../plans/laboratory-showcase.md) is planned after the interface refurbishment.** The current survey replay demonstrates selected steps rather than the complete route below.

For a technical review, the [engineering decisions](#engineering-decisions) explain how LADA coordinates changes, preserves relationships and keeps reviews attached to the right submission version.

## From assignment to submission

The planned route follows one synthetic sample through these connected tasks:

| Stage | Question the showcase will explain |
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
| Several assignment changes must succeed together | Check revisions and conflicts before committing a booking batch | [Booking changes](../engineering.md#booking-changes) and [schedule screens](../tour.md#quotations-and-scheduling) |
| Sampling creates downstream analysis work | Preserve the source relationship, prevent duplicate generation and retain independently edited schedules | [From a sampling plan to analysis](../engineering.md#from-a-sampling-plan-to-analysis) |
| Available methods change while projects retain earlier selections | Separate current capabilities from the method and instrument selected for a project | [Laboratory data model](../engineering.md#laboratory-data-model) |
| A new submission must not inherit an earlier review | Track results and original records separately and attach review to the submitted version | [Versioned approval](../engineering.md#versioned-approval) and [submission history](../tour.md#laboratory-review) |

In the existing synthetic example, sample **NI-04-S01** has two containers with different test assignments and condition notes. The laboratory screen then shows received material, results awaiting review and original records still due. [Follow that example](../tour.md#collection-and-laboratory-review).

## Evidence and scope

The public replay presents captured application states with synthetic records. It cannot change a schedule, receive a container or submit results to the application. The operational Django and PostgreSQL application remains private.

[Validation and scope](../validation.md#private-application-verification) records the application revision and selected checks previously verified. It also identifies source tests that were outside that run. The planned laboratory tour will need fresh verification after refurbishment; the existing record does not certify that future interface.

[ML dataset integrity](ml-data-integrity.md) · [Quotation and approval automation](quotation-approvals.md) · [All three routes](../../README.md)
