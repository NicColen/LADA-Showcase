[LADA](../../README.md) / Quotation and approval automation

# Carry reviewed terms through to an issued document

A laboratory's capabilities and prices can change while quotations and PDF drafts are being prepared. Follow the process from importing the available tests and prices to obtaining a manager's approval and issuing the client document.

**[▶ Watch the quotation tour · 4 min 52 s](https://niccolen.github.io/LADA-Showcase/quotation/)**

Ten chapters follow a fictional USD 3,080 water and sediment quotation. Watch the project brief take shape, a second test inherit the location count and the issued client copy carry the laboratory’s letterhead and the approved total. [Recording plan](../plans/quotation-workflow.md) · [Engineering notes](https://niccolen.github.io/LADA-Showcase/quotation/engineering.html)

## Follow one quotation

1. Inspect a capability spreadsheet and its proposed catalogue changes.
2. Enter the client contact and contract start date. Follow the project brief into the test table, where Alex opens and removes a custom item.
3. Select pH to fill its method, USD 80 price and three-round frequency. Enter two locations, then add conductivity. Its row inherits the two locations and draws its own USD 120 price from the catalogue. Switch to Water chemistry and add dissolved oxygen. The tour then jumps to the completed seven-row schedule, including two sediment tests with one round per site.
4. Price one field day for two sampling staff at USD 180 each and one vehicle at USD 90. Add the USD 150 reporting fee and submit the USD 3,080 quotation for a manager’s review.
5. Change the project title to “North Inlet Water and Sediment Survey” in the PDF draft, check the regenerated preview and issue the client copy with its full test schedule.

## The approved test schedule

| Catalogue category | Test | Unit price (USD) | Tests | Line total (USD) |
| --- | --- | ---: | ---: | ---: |
| Coastal water | pH | 80 | 6 | 480 |
| Coastal water | Conductivity | 120 | 6 | 720 |
| Water chemistry | Dissolved oxygen | 35 | 6 | 210 |
| Water chemistry | Nitrate | 65 | 6 | 390 |
| Water chemistry | Orthophosphate | 70 | 6 | 420 |
| Surface sediment | Moisture | 45 | 2 | 90 |
| Surface sediment | Organic matter | 85 | 2 | 170 |
| | **Testing subtotal** | | | **2,480** |

The replay uses screens captured from LADA with fictional records. An animated pointer and camera guide viewers through the form.

## Inspect the engineering

| Question | Design described in the engineering notes |
| --- | --- |
| What happens when a catalogue changes after a quotation uses it? | Versioned capabilities preserve the original reference while the catalogue evolves. |
| Can an old approval authorize changed commercial terms? | Revision and fingerprint checks bind approval to relevant inputs; the server checks output requests too. |
| Can descriptive wording change independently of the agreed figures? | The print editor stores wording and layout separately from reviewed amounts. |
| Will a later download reproduce the issued edition? | Issuance archives the rendered PDF bytes; repeating the request does not create a second edition. |

[Explore the design and its example](https://niccolen.github.io/LADA-Showcase/quotation/engineering.html). The [Pages workflow](../../.github/workflows/pages.yml) runs the [quotation player checks](../../tests/quotation.cjs); those checks validate the public replay, not the private backend's approval and issuance rules. [Validation and scope](../validation.md) explains the distinction between application evidence and executable showcase checks.

The quotation is one entry into the same LADA application. Continue to [laboratory workflow engineering](laboratory-workflows.md) for scheduling and sample handoffs, or to [ML dataset integrity](ml-data-integrity.md) for the runnable Python case study.

[All three routes](../../README.md#choose-a-route)
