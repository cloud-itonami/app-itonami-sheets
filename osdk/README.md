<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sheets — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sheets-v1`
- **Display Name**: Itonami Sheets Workbook Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiSheetsWorkbookToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiSheetsWorkbookToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Workbook` (PK: `entityId`) — Top-level spreadsheet artifact containing tabs, named ranges, and chart descriptors. Mirrors the kotoba-lang/sheets model.cljk workbook record.
- `Tab` (PK: `entityId`) — A single worksheet tab within a workbook, identified by a stable string id. Corresponds to the Tab record in model.cljk.
- `BoundedCell` (PK: `entityId`) — A single cell with a bounded value, formula, or style metadata. Maps to the BoundedCell record in bounded_cells.kotoba.
- `NamedRange` (PK: `entityId`) — A named reference to a contiguous range of cells, used for formulas and chart data sources. Corresponds to the NamedRange record in model.cljk.
- `ChartDescriptor` (PK: `entityId`) — Metadata describing a chart embedded in a workbook tab, including type, data source, and axis labels. Maps to the ChartDescriptor record in chart.cljk.
- `WireEnvelope` (PK: `entityId`) — Lossy projection of a workbook into the Kotoba office envelope wire format (application/json, :sheets/workbook resource kind). Used for serialization and round-trip via wire.cljk.
