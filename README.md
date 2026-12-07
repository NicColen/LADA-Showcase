# LADA · Environmental testing and ecological data

LADA connects field observations, laboratory results and machine learning datasets. Its web interface, **LAMS**, lets a field team track a sample by container, a reviewer correct a species record and a dataset curator trace an image back to its survey.

[Product walkthrough (PDF)](LADA-Showcase.pdf) · [Interactive split audit](LADA-Demo.html) · [Screen tour](docs/tour.md) · [Engineering notes](docs/engineering.md) · [Python example](example/README.md)

## Six annotations, one encounter

How many independent examples are in the Common Sandpiper row below? The survey has **six annotated targets from one known capture group**. A random image split could put views of the same birds on both sides of an evaluation. LADA keeps related images together and carries that decision through to the crops used for classification.

![LAMS species recognition workbench showing six Common Sandpiper targets in one known capture group](assets/ml-readiness.png)

*North Inlet Survey, a fictional project. The workbench separates the source of each image, the number of targets, completed reviews and known capture groups. Final eligibility is checked at release.*

## Try the split audit

Download [LADA-Demo.html](LADA-Demo.html) and open it in a browser. The demo runs offline with five synthetic photos.

1. Follow the link from A to B through a shared encounter, then from B to C through a shared bird. A already belongs to a frozen test set.
2. Turn on **Only the system has verified C**. The group goes on hold because C is restricted to training.
3. Turn off **B and C show the same bird** to compare a different set of evidence. A and B stay in test. C can now enter training.

The [Python version](example/README.md) builds the groups from typed links and includes tests for conflicting assignments, input order and the probability of splitting a group by chance. Run it with Python 3.10 or newer. No packages are required.

```sh
python example/encounters.py
python example/encounters.py --machine
python -m unittest discover -s example -v
```

## Inside the product

| Workflow | A decision the team can trace |
| --- | --- |
| [Species review](docs/tour.md#species-review) | Which birds belong to one observation, and which are visible in each photo? |
| [Dataset preparation](docs/engineering.md#dataset-releases) | Which scenes and individual crops qualify, and which split can receive them? |
| [Quotations and scheduling](docs/tour.md#quotations-and-scheduling) | Which version was approved, and who is booked for the fieldwork? |
| [Collection and laboratory review](docs/tour.md#collection-and-laboratory-review) | Which container reached the analyst, and which records still need review? |

LADA also supports laboratory capability reviews, equipment purchase and repair approvals, staff messaging and document preparation. Supported interface languages include English and Simplified Chinese.

## Scope

The application uses Python, Django, PostgreSQL and JavaScript. Background workers process media and run detector jobs. The [engineering notes](docs/engineering.md) cover the data model, transaction boundaries, provenance and evaluation limits.

The operational application, original images and business records remain private. This repository contains product documentation, English screens rendered from application templates with synthetic records, and a standalone implementation of the split example. The example runs independently of LAMS.
