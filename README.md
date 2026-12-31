# QA-Intern-10Pearls

QA Internship assessments for **10Pearls**.

**Author:** Qasim Zahoor  
**Repository:** https://github.com/qasimzahoor825/QA-Intern-10Pearls

## Contents

| Assessment | Deliverable | Description |
|------------|-------------|-------------|
| Assessment 1 | [Assignment1_ReqAnalysis.docx](Assignment1_ReqAnalysis.docx) | Requirement Analysis |
| Assessment 2 | [Assignment-2/](Assignment-2/) | Test plan, test cases, and test execution report (Online Book Store) |
| Assessment 3 | [Assignment-3/](Assignment-3/) | Bug reports + release notes (Excel) |
| Assessment 4 | [Assignment-4/](Assignment-4/) | Playwright UI automation for Daraz.pk (POM) |

## Assignment 2 (Test Plan & Test Cases) — Guideline Compliant

| File | Description |
|------|-------------|
| [Test Plan - Online Book Store.docx](Assignment-2/Test%20Plan%20-%20Online%20Book%20Store.docx) | High-level test plan (Intro, Scope, Objectives, Test Environment, Testing Types, Entry/Exit Criteria, Risks & Assumptions, Deliverables). Author: Qasim Zahoor |
| [test_cases.csv](Assignment-2/test_cases.csv) | 22 test cases with Test Case ID, Scenario, Steps, Expected Result, Priority, Test Type (Smoke/Regression/Negative/Automation Candidate), Status, Suite |
| [Report_Summary.html](Assignment-2/Report_Summary.html) | Test execution summary report |
| [test_run_report.pdf](Assignment-2/test_run_report.pdf) | Test execution report (PDF) |

**Execution Date / Reporting Period:** December 16, 2026 (2026-12-16)  
**Note:** Testworthy project/suite/test-run creation and execution are performed in the Testworthy UI; exported artifacts are included here.

## Assignment 3 (Bug Reporting) — Guideline Compliant

| File | Description |
|------|-------------|
| [Bug_Report.xlsx](Assignment-3/Bug_Report.xlsx) | Bug report sheet + Release Notes sheet (Author: Qasim Zahoor) |

**Bug report includes:** Bug ID, Title, Description, Steps to Reproduce, Expected Result, Actual Result, Severity, Priority, Environment, Status.  
**Release notes include:** Total bugs reported, high/critical issues, major functional problems, overall quality observations.

## View & Edit Options

### Assignment 1
| Option | Link |
|--------|------|
| **View online** | [Open in Office Viewer](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fqasimzahoor825%2FQA-Intern-10Pearls%2Fmain%2FAssignment1_ReqAnalysis.docx) |
| **Download** | [Download DOCX](https://raw.githubusercontent.com/qasimzahoor825/QA-Intern-10Pearls/main/Assignment1_ReqAnalysis.docx) |

### Assignment 2
| File | View | Download |
|------|------|----------|
| Test Plan (DOCX) | [View online](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fqasimzahoor825%2FQA-Intern-10Pearls%2Fmain%2FAssignment-2%2FTest%20Plan%20-%20Online%20Book%20Store.docx) | [Download](https://raw.githubusercontent.com/qasimzahoor825/QA-Intern-10Pearls/main/Assignment-2/Test%20Plan%20-%20Online%20Book%20Store.docx) |
| Test Cases (CSV) | [View on GitHub](https://github.com/qasimzahoor825/QA-Intern-10Pearls/blob/main/Assignment-2/test_cases.csv) | [Download](https://raw.githubusercontent.com/qasimzahoor825/QA-Intern-10Pearls/main/Assignment-2/test_cases.csv) |
| Execution Summary (HTML) | [View on GitHub](https://github.com/qasimzahoor825/QA-Intern-10Pearls/blob/main/Assignment-2/Report_Summary.html) | [Download](https://raw.githubusercontent.com/qasimzahoor825/QA-Intern-10Pearls/main/Assignment-2/Report_Summary.html) |
| Execution Report (PDF) | [View on GitHub](https://github.com/qasimzahoor825/QA-Intern-10Pearls/blob/main/Assignment-2/test_run_report.pdf) | [Download](https://raw.githubusercontent.com/qasimzahoor825/QA-Intern-10Pearls/main/Assignment-2/test_run_report.pdf) |

### Assignment 3
| File | View | Download |
|------|------|----------|
| Bug Report (XLSX) | [View online](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fqasimzahoor825%2FQA-Intern-10Pearls%2Fmain%2FAssignment-3%2FBug_Report.xlsx) | [Download](https://raw.githubusercontent.com/qasimzahoor825/QA-Intern-10Pearls/main/Assignment-3/Bug_Report.xlsx) |

| Option | Link |
|--------|------|
| **Edit README** | [Edit on GitHub](https://github.com/qasimzahoor825/QA-Intern-10Pearls/edit/main/README.md) |

> **Note:** `.docx`/`.xlsx` files are binary and cannot be edited directly on GitHub. Download and edit in Microsoft Office/Google Docs-compatible apps, then upload the updated version.

## Assignment 4 (Playwright Automation - Daraz.pk)

| File | Description |
|------|-------------|
| [Assignment-4/](Assignment-4/) | Playwright project (tests, Page Objects, config, README) |
| [tests/daraz.spec.js](Assignment-4/tests/daraz.spec.js) | End-to-end UI test covering search, filters, product count, and product details |
| [pages/](Assignment-4/pages/) | Page Object Model classes (`HomePage`, `SearchResultsPage`, `ProductDetailsPage`) |

**How to run:**
```bash
cd Assignment-4
npm install
npx playwright install
npm test
```

