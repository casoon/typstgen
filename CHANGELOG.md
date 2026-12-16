# Changelog

All notable changes to this project are documented in this file. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **Install:** Installers for macOS and Linux (shell) and Windows (PowerShell) in every release; they verify the SHA-256 checksum and install into `~/.local/bin`. Details: [Installation](https://casoon.github.io/typstgen/docs/getting-started/installation/).
- **Release:** Builds for Windows on arm64, a CycloneDX SBOM (`typstgen.cdx.xml`) and binaries built with `cargo auditable`.

### Changed

- **Release:** Archives are built by dist and named `typstgen-<target>.tar.gz` (`.zip` on Windows), without the version; the combined checksum file is `sha256.sum` instead of `SHA256SUMS`. Signed build provenance covers the installers and the Wasm build as well. `cargo binstall typstgen` reads the new names.

- **Pages:** the project site uses the current shared theme (0.27.0).
- **Pages:** the footer links the matching CASOON service page.
- **Contributors:** the crate is published to crates.io from a tag workflow (`release-crates.yml`) through Trusted Publishing, after approval in the `crates-io` environment.

## [0.6.5] - 2026-12-09

### Added

- **E-invoices:** Credit notes (UNTDID 1001 type code 381) from the business-templates credit-note JSON (`metadata.credit_note_number`, `metadata.date`, optional `metadata.invoice_reference` as BT-25) via `--zugferd` (CII), `e-invoice --format xrechnung-3.0` and `peppol-bis-3.0` (UBL `CreditNote`). Amounts stay as given; invoices are unchanged. Details: [E-invoices](https://casoon.github.io/typstgen/docs/guides/e-invoices/#credit-notes).

## [0.6.4] - 2026-12-07

### Added

- **Release:** Tagged releases also carry the browser build as `typstgen-wasm-<version>.tar.gz` (wasm-bindgen ES module, optimised `.wasm`, typings) with SHA-256 checksum and signed build provenance. Details: [Rust and Wasm](https://casoon.github.io/typstgen/docs/reference/library/#wasm).

### Security

- **Dependencies:** `serde_json` 1.0.157 (RUSTSEC-2026-0649).

## [0.6.3] - 2026-12-05

### Added

- **Release:** Tagged releases carry prebuilt binaries for macOS, Linux (musl) and Windows with SHA-256 checksums and signed build provenance; `cargo binstall typstgen` uses them. Details: [Installation](https://casoon.github.io/typstgen/docs/getting-started/installation/).

### Changed

- **MCP:** The server is built on rmcp 3.12 (was 2.2), and `url` is updated, which clears RUSTSEC-2026-0457, -0462 and -0592. The tools are unchanged.
- **Pages:** the project site uses the current shared theme (0.23.2).


## [0.6.2] - 2026-10-31

### Added

- **E-invoices:** VAT codes `IntraCommunity` (category K, exemption code `VATEX-EU-IC`) and `Export` (category G,
  `VATEX-EU-G`) for CII and UBL. An intra-Community supply needs the buyer's VAT ID, a delivery date or
  period and the new `metadata.delivery_country_code` (BT-80, written to both formats, with optional
  `delivery_city` and `delivery_postal_code`, which XRechnung requires once a country is given); an export
  needs none of these. Defaults can be overridden with `vat_rate.exemption_reason_code`.

## [0.6.1] - 2026-10-31

### Added

- **Profiles:** A document profile can offer `xrechnung-3.0` or `peppol-bis-3.0` as its `output_profile`.
  `validate-document` then reports the fields `typstgen e-invoice` requires, with their JSON paths
  (`OUTPUT-REQUIRED`), from the same check; the XML itself is still written by `e-invoice`.

### Changed

- **Website:** the start page has a section on invoices with a real `typstgen e-invoice` run, and
  counts all nine MCP tools.
- **Website:** on phones the header shows every link without sideways scrolling, and links in the
  invoice section are underlined.
- **Docs:** the [CLI reference](https://casoon.github.io/typstgen/docs/reference/cli/) covers
  `prepare-invoice`, `e-invoice` and the document-profile commands, the
  [AI agents guide](https://casoon.github.io/typstgen/docs/guides/ai-agents/#tools) lists every
  MCP tool, and the README starts with what typstgen does and how it works.

## [0.6.0] - 2026-10-30

### Added

- **E-invoices:** `typstgen e-invoice`, `zugferd::ubl_xml_from_docgen` and the MCP tool `e_invoice`
  write XRechnung 3.0 and Peppol BIS Billing 3.0 as UBL 2.1 from the same invoice model as the CII
  XML. Electronic addresses, buyer and order references, seller telephone and payment means codes
  are read from the invoice JSON; schema and Schematron validation are reported as `not_run`.

- **Invoices:** Configurations support US presentation choices and additive sales-tax components,
  with separate taxable bases and rounded amounts. Sales-tax invoices are excluded from CII export.

- **Invoices:** `prepare-invoice` and the matching Rust/MCP API build canonical invoice values
  from user-owned tax and presentation configuration without requiring a national catalog.

- **Profiles:** Data-driven document profile listing, selection and invoice validation are shared
  by the Rust library, CLI and MCP, with field diagnostics and separate external-validation states.

- **ZUGFeRD:** VAT code `Kleinunternehmer` is accepted as an alias for `Exempt` (category E), as used
  by older invoice JSON files. It still needs `exemption_reason` or `exemption_reason_code`.

### Changed

- **ZUGFeRD:** `company.contact.name` is written as the seller contact (BT-41) in the CII XML.
- **Docs:** docgen is discontinued. Its templates live on as the Typst package `business-templates`
  in [typst-business-templates](https://github.com/casoon/typst-business-templates), and help texts
  call the invoice data "business-templates invoice JSON".
- **Website:** the start page shows a real compile run (a letter that compiles, a missing import that
  fails with exit code 1) next to the PDF it wrote, and how typstgen works as a diagram.
- **Website:** on the start page the introduction follows the title directly, beside the install tabs;
  the badges moved below the compile run.
- **Docs:** the
  [installation guide](https://casoon.github.io/typstgen/docs/getting-started/installation/) covers
  the MCP setup and lists every Cargo feature, and the
  [templates guide](https://casoon.github.io/typstgen/docs/guides/templates/) shows the import
  lookup order as a diagram.

### Fixed

- **Profiles:** Explicit invoice payment-account details also supply the PDF footer's bank name,
  instead of retaining the company default bank name when an account is overridden.

- **ZUGFeRD:** Line amounts and tax amounts round directly to cents without a second rounding
  through four fractional digits, preserving correct results at sub-cent boundaries.

- **ZUGFeRD:** Invalid calendar dates, conflicting currencies and stated tax-group values that
  disagree with the normalized invoice are rejected before CII generation.

- **Profiles:** Malformed/conflicting optional dates and unsupported invoice discounts block the
  rendering view; seller diagnostics point to the company input fields.

### Security

- **Dependencies:** Updated rustls, rustls-webpki and webpki-roots to patched versions, Tokio to
  1.53.3 and the withdrawn yoke-derive version to 0.8.4; no RustSec vulnerabilities remain in the lockfile.

## [0.5.0] - 2026-10-13

### Breaking

- `archive::Report` has a new public field `notes`; struct literals need it.

### Added

- `verify` accepts a PDF signed after recording: when the stored PDF starts with the recorded
  bytes and the appended incremental updates carry a signature, the document passes with a note.
  Revisions appended without a signature fail. `archive::Report` has a new public field `notes`.
- Guide [Signing](https://casoon.github.io/typstgen/docs/guides/signing/): sign with pyHanko (PAdES, RFC 3161 timestamp), keep
  PDF/A and ZUGFeRD valid, and when a signature matters in Germany. The archiving guide shows how
  to timestamp `archive.json` with `openssl ts`.

## [0.4.1] - 2026-10-12

### Changed

- The Typst world (fonts, template roots, packages, `datetime.today()`) now comes from the new
  [`embedded-typst`](https://crates.io/crates/embedded-typst) crate, shared with renderreport. No
  change in behaviour.

## [0.4.0] - 2026-10-11

### Breaking

- `Config` has three new public fields; struct literals need `..Config::default()`.
- `Output` has a new public field `pages`; `CompileOptions` has `zugferd_xml` (with the `zugferd`
  feature), so struct literals need `..CompileOptions::default()`.

### Added

- `typstgen mcp`: a Model Context Protocol server over stdio with the tools `check`, `preview`,
  `compile` and `list_templates`, restricted to a workspace directory (`--root`). Errors are
  returned to the agent as `path:line:column` lines so it can fix them itself. `mcp` feature, on by
  default.
- `render_png` renders one page as PNG (`png` feature) and `Error::PageOutOfRange`.
- `Output::pages`: the number of pages of the compiled document.
- ZUGFeRD / Factur-X e-invoices (EN 16931, `zugferd` feature, on by default): `--zugferd
  invoice.json --company company.json` builds the CII XML from docgen invoice data, checks it, embeds
  it as `factur-x.xml` in a PDF/A-3 and adds the Factur-X XMP schema. Library:
  `zugferd::xml_from_docgen`, `CompileOptions::zugferd_xml`, `Error::Zugferd`. MCP: `zugferd`
  parameter of `compile`.
- Archive manifests (`archive` feature, on by default): `compile --manifest archive.json` records
  the options and the SHA-256 of the PDF, of every file Typst read and of every font file loaded;
  `typstgen verify` checks that the PDFs are unchanged and rebuild byte for byte. Library:
  `archive::{compile_and_record, verify, Job, Report}`, `Error::Archive`. `verify --rebuild-only`
  skips the stored PDFs for CI checkouts.
- Guide "Checks and CI": pinned fonts and packages, a local verify script and a tag-triggered
  GitHub Actions workflow.
- Example `examples/thesis.typ`: a seminar paper built on a local package
  (`examples/packages/local/thesis/0.1.0`) with BibTeX citations, compiled as PDF/A-2b.
- Typst packages: `#import "@preview/…"` and `@local/…` resolve from the same package data and
  cache directories as the typst CLI. Missing `@preview` packages are downloaded from Typst
  Universe (`download` feature, on by default, pure-Rust TLS). New `typstgen.toml` keys
  `package_path`, `package_cache_path` and `download_packages`. Native builds only.
- Tests for citations and `#bibliography` (BibTeX) under PDF/A-2b.

## [0.3.0] - 2026-09-24

### Added

- `compile_with_options` and `CompileOptions`: values for `sys.inputs`, PDF standards (PDF
  version, PDF/A, PDF/UA-1), a fixed creation timestamp (also used by `datetime.today()`), page
  ranges and untagged output. `PdfStandard` and `PageRange` parse the names the `typst` CLI uses.
- CLI flags `--input KEY=VALUE`, `--pdf-standard`, `--creation-timestamp` (falls back to
  `SOURCE_DATE_EPOCH`), `--pages` and `--no-pdf-tags`.
- The Wasm request accepts `inputs`, `pdf_standards`, `creation_timestamp`, `pages` and
  `pdf_tags`.

## [0.2.0] - 2026-09-24

### Breaking

- `Config::resolve_template_path` and `Error::TemplatePathNotFound` are removed; use
  `Config::template_roots`, which returns every existing template directory.
- Minimum supported Rust version is now 1.92 (required by Typst 0.15).

### Added

- `compile_with_warnings` returns the PDF together with Typst's warnings; the CLI prints them to
  stderr.
- Errors and warnings name the file, line and column.

### Changed

- Typst 0.15 (was 0.13).
- Template directories are optional: documents without imports compile without any.
- Every existing entry of `template_paths` is searched per import, in order, instead of only the
  first existing one. Entries that are not directories are skipped.
- Fonts found on disk are loaded only when a document uses them, and each face of a font
  collection is registered once.

### Fixed

- `datetime.today()` returns a date instead of a date and time, and honours `offset`.

### Security

- quick-xml 0.38 (RUSTSEC-2026-0194, RUSTSEC-2026-0195) is still pulled in through Typst's
  bibliography support; no fixed version is available yet. Do not compile untrusted documents.

## [0.1.0] - 2026-08-01

### Added

- `typstgen compile`, the Rust library and the Wasm export, with template paths from
  `typstgen.toml` and Typst's bundled fonts.
