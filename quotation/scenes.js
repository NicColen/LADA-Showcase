window.quotationTour = [
  {
    "id": "capabilities",
    "title": "Import capabilities",
    "note": "The workbook represents the complete active catalogue. Staff review the comparison before committing it. A capability already used in a quotation can retain its original method and price when the catalogue changes.",
    "steps": [
      {
        "title": "Choose the capability workbook",
        "caption": "The laboratory’s Excel workbook lists two surface-water tests, pH and conductivity, with reference prices in Chinese yuan (CNY).",
        "image": "frames/02-intake-workbook.webp",
        "alt": "Capability import page with the North Inlet workbook selected.",
        "duration": 3600,
        "frames": [
          {
            "image": "frames/01-intake-open.webp",
            "alt": "English capability import screen with the workbook controls.",
            "duration": 1500
          }
        ]
      },
      {
        "title": "Check the methods and prices",
        "caption": "The preview shows what will enter the catalogue. Open the pH row to inspect its method and reference price before applying the import.",
        "image": "frames/04-intake-method-details.webp",
        "alt": "Expanded preview for the Electrometric pH method.",
        "duration": 4300,
        "frames": [
          {
            "image": "frames/03-intake-preview.webp",
            "alt": "Workbook comparison lists the proposed capability additions.",
            "duration": 2100
          }
        ]
      },
      {
        "title": "Apply the import",
        "caption": "Confirmation makes the imported capabilities available for quotation entry.",
        "image": "frames/05-intake-applied.webp",
        "alt": "The capability import success message in LADA.",
        "duration": 3300
      }
    ]
  },
  {
    "id": "quotation",
    "title": "Build the quotation",
    "note": "The form suggests a method, price and frequency. The server independently recomputes the line amounts and checks the total when the quotation is submitted.",
    "steps": [
      {
        "title": "Identify the project and client",
        "caption": "The salesperson opens Q-NIS-001 for the North Inlet Survey, commissioned by Estuary Research Partners.",
        "image": "frames/07-quotation-client.webp",
        "alt": "Project and client fields on the new quotation.",
        "duration": 3500,
        "frames": [
          {
            "image": "frames/06-quote-open.webp",
            "alt": "A new quotation form before project details are entered.",
            "duration": 1100
          }
        ]
      },
      {
        "title": "Select pH and inspect the defaults",
        "caption": "Choosing pH under Surface Water fills its preferred Electrometric method, ¥80 reference price and three testing rounds.",
        "image": "frames/09-quotation-autofill.webp",
        "alt": "The pH quotation row shows the method, price and frequency.",
        "duration": 4400,
        "frames": [
          {
            "image": "frames/08-quotation-category.webp",
            "alt": "Surface Water is selected for the first quotation line.",
            "duration": 1800
          }
        ]
      },
      {
        "title": "Price the two-site survey",
        "caption": "Two sites across three rounds give six tests per parameter. The conductivity row carries over the site count. The two lines come to ¥480 and ¥720.",
        "image": "frames/11-quotation-two-parameters.webp",
        "alt": "Completed pH and conductivity lines for two sites and three rounds.",
        "duration": 5000,
        "frames": [
          {
            "image": "frames/10-quotation-quantity.webp",
            "alt": "The pH subtotal updates to ¥480 after the location count changes.",
            "duration": 2300
          }
        ]
      },
      {
        "title": "Check the amount",
        "caption": "The reference total is CNY 1,200. This example uses the full reference price and adds no fees.",
        "image": "frames/13-quotation-final-amount.webp",
        "alt": "The fee summary shows a final quotation amount of ¥1,200.",
        "duration": 3400,
        "frames": [
          {
            "image": "frames/12-quotation-total.webp",
            "alt": "The salesperson applies 100 percent of the ¥1,200 reference price.",
            "duration": 1900
          }
        ]
      }
    ]
  },
  {
    "id": "review",
    "title": "Review and approve",
    "note": "Approval applies to a saved revision and its commercial terms. An unsaved edit blocks output from the form. A saved change to those terms requires a current approval before the server will issue a document.",
    "steps": [
      {
        "title": "Submit for manager review",
        "caption": "Alex Chen checks the ¥1,200 total and submits the quotation. Emily Park sees it in her review queue.",
        "image": "frames/03-pending-queue.webp",
        "alt": "Emily Park's quotation queue shows Q-NIS-001 in review.",
        "duration": 3900,
        "frames": [
          {
            "image": "frames/01-sales-ready.webp",
            "alt": "Salesperson's fee summary with the Submit quotation action.",
            "duration": 1500
          },
          {
            "image": "frames/02-submit-confirmation.webp",
            "alt": "LADA asks the salesperson to confirm submission.",
            "duration": 1700
          }
        ]
      },
      {
        "title": "Approve this quotation",
        "caption": "Emily opens the saved quotation, reviews the amount and confirms approval. LADA records who approved the revision.",
        "image": "frames/07-approved-version.webp",
        "alt": "The saved quotation identifies Emily Park as the approving reviewer.",
        "duration": 4000,
        "frames": [
          {
            "image": "frames/04-review-open.webp",
            "alt": "Manager review form for North Inlet Survey.",
            "duration": 1500
          },
          {
            "image": "frames/05-review-amount.webp",
            "alt": "The manager's fee summary shows the amount and approval action.",
            "duration": 1700
          },
          {
            "image": "frames/06-approve-confirmation.webp",
            "alt": "Confirmation dialog for quotation approval.",
            "duration": 1700
          }
        ]
      },
      {
        "title": "Try printing an unsaved change",
        "caption": "Editing the project name blocks printing from that form. Discarding the edit restores the approved quotation for the PDF editor.",
        "image": "frames/09-stale-output-blocked.webp",
        "alt": "The application blocks output while the editor has unsaved changes.",
        "duration": 4300,
        "frames": [
          {
            "image": "frames/08-unsaved-edit.webp",
            "alt": "The project name changes in the form after approval.",
            "duration": 1800
          }
        ]
      }
    ]
  },
  {
    "id": "pdf",
    "title": "Edit and issue the PDF",
    "note": "Print wording is a private draft, separate from the approved amount. Issuing archives the preview bytes, and a later download retrieves that archived edition.",
    "steps": [
      {
        "title": "Select wording on the PDF",
        "caption": "Open the print editor from the approved quotation. Selecting the project title on the PDF opens the corresponding text field.",
        "image": "frames/02-link.webp",
        "alt": "A project-title field is active beside the PDF preview.",
        "duration": 3600,
        "frames": [
          {
            "image": "frames/10-approved-output.webp",
            "alt": "The restored approved quotation offers its print editor.",
            "duration": 1150
          },
          {
            "image": "frames/01-editor.webp",
            "alt": "The real PDF preview and independent wording editor.",
            "duration": 2100
          }
        ]
      },
      {
        "title": "Revise the client-facing title",
        "caption": "Add “Surface Water” to the printed title. The preview regenerates while the agreed amount stays at ¥1,200.",
        "image": "frames/04-preview.webp",
        "alt": "The regenerated PDF shows the revised project title.",
        "duration": 3800,
        "frames": [
          {
            "image": "frames/03-typing.webp",
            "alt": "The project-title change is being typed in the wording editor.",
            "duration": 1500
          }
        ]
      },
      {
        "title": "Save a wording draft",
        "caption": "Save the wording as “Partner issue” so the salesperson can return to it.",
        "image": "frames/06-saved.webp",
        "alt": "The wording-draft library lists the saved Partner issue draft.",
        "duration": 3300,
        "frames": [
          {
            "image": "frames/05-save.webp",
            "alt": "A name for the private wording draft is entered.",
            "duration": 1500
          }
        ]
      },
      {
        "title": "Issue the PDF",
        "caption": "Download the approved quotation. The issued edition is listed in its history. Open the sample to inspect the document that was generated.",
        "image": "frames/09-issued-page.webp",
        "alt": "The actual one-page North Inlet quotation, showing both test lines and the ¥1,200 total.",
        "duration": 5500,
        "frames": [
          {
            "image": "frames/07-issue.webp",
            "alt": "The salesperson is ready to issue the previewed quotation.",
            "duration": 1800
          },
          {
            "image": "frames/08-history.webp",
            "alt": "The issued PDF edition appears in the document history.",
            "duration": 2200
          }
        ],
        "document": {
          "href": "north-inlet-quotation.pdf",
          "label": "Open the issued sample PDF"
        }
      }
    ]
  }
];
