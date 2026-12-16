export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sheets" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sheets-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamisheetsworkbook" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSheets" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Sheets Workbook Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the kotoba-lang/sheets portable CLJC workbook model, covering tabs, bounded cells, named ranges, chart descriptors, and wire envelopes with validation-gated execution." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiSheetsWorkbookToRepositoryAnchor",
    "fromObject": "Workbook",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiSheetsWorkbookToCanonicalParent",
    "fromObject": "Workbook",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-sheets-workbook-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Workbook": "entityId",
  "Tab": "entityId",
  "BoundedCell": "entityId",
  "NamedRange": "entityId",
  "ChartDescriptor": "entityId",
  "WireEnvelope": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-workbook": {
    "objectType": "Workbook",
    "primaryKey": "entityId"
  },
  "add-tab-to-workbook": {
    "objectType": "Tab",
    "primaryKey": "entityId"
  },
  "define-named-range": {
    "objectType": "NamedRange",
    "primaryKey": "entityId"
  },
  "set-bounded-cell-value": {
    "objectType": "BoundedCell",
    "primaryKey": "entityId"
  },
  "project-workbook-to-envelope": {
    "objectType": "WireEnvelope",
    "primaryKey": "entityId"
  },
  "rehydrate-wire-envelope": {
    "objectType": "Workbook",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
