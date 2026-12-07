[LADA](../README.md) / Screen tour

# North Inlet Survey

At a coastal survey, a field team records birds and collects water samples. The two workflows share a practical question. When a record changes, which decisions still stand?

These English screens come from separate browser runs of LAMS templates with fictional records. Each illustrates a particular workflow state. The [PDF walkthrough](../LADA-Showcase.pdf) pairs desktop and mobile views.

## Species review

A reviewer opens the pending Common Sandpiper identification. The queue keeps new identifications, approved submissions and returned work separate. A correction links to the earlier decision, so a reviewer can reconstruct the history.

![Pending Common Sandpiper and Little Egret identifications in the review queue](../assets/identification-review.png)

### Two views of the same flock

Two birds are visible in one photograph. Three are visible in another, including the first two. Five boxes are correct for annotation, but the field record should count the three distinct birds. Here the reviewer can examine a proposed correction from five to three.

<img src="../assets/count-correction.png" width="290" alt="Mobile form proposing a change from five birds to three because both views show the same flock">

The correction is still a proposal. A reviewer must confirm the change. Each photograph retains its own boxes, and the observation carries the shared count.

### Before a dataset release

The [species workbench](../assets/ml-readiness.png) shows four company images and one external image with eight targets across three species. Seven have recorded box and species reviews. The Grey Plover row has one external target and no recorded review. Its presence in the catalogue alone does not settle eligibility.

The six Common Sandpiper targets share a capture group. To explore a second kind of link that can cross encounters, open the [standalone split audit](../LADA-Demo.html) locally. It uses a separate five-photo example.

## Quotations and scheduling

Changing an approved quotation can affect both the printable document and the contract. When someone edits the underlying quotation and tries to print, LAMS pauses the action. Returning to the editor keeps the edits available.

<img src="../assets/quote-warning.png" width="290" alt="Mobile warning requesting approval for edited quotation terms before download or contract creation">

The project Gantt chart places the North Inlet sampling package alongside other projects. A coordinator can compare the planned dates with the bookings of individual staff.

![Project Gantt chart showing the North Inlet Survey sampling window alongside three other field projects](../assets/package-schedule.png)

The staff timeline shows where the same team is needed across projects. A proposed move can become stale while a second planner is working. The [scheduling checks](engineering.md#booking-changes) apply when the planner saves the changes.

![Staff timeline showing the North Inlet Survey and assignments across the ecology team](../assets/staff-schedule.png)

## Collection and laboratory review

Sample **NI-04-S01** at East Pier has two containers. The 250 mL glass container is for coastal pH and conductivity. The 500 mL plastic container is for turbidity. A collector can confirm each container and record its condition on a phone.

<img src="../assets/field-collection.png" width="290" alt="Two collected containers with distinct volumes, materials and assigned parameters at East Pier">

On the analyst’s screen, the same sample identifier and container number appear in the received list. Version 3 of the pH results covers three samples and awaits lead review. The raw records still need to be delivered. Changing the tested sample list requires both submissions to be renewed.

![Laboratory delivery view showing version 3 of test results awaiting review and raw records still outstanding](../assets/result-review.png)

[Read the engineering notes](engineering.md) · [Run the audit in Python](../example/README.md)
