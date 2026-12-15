export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sheets" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sheets-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamisheets" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSheets" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Sheets Workbook Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the portable CLJC spreadsheet model covering workbook tabs, bounded cells, formulas, named ranges, chart descriptors, and the Kotoba office wire envelope." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-sheets-osdk/1" as const;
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
  "set-bounded-cell-value": {
    "objectType": "BoundedCell",
    "primaryKey": "entityId"
  },
  "define-named-range": {
    "objectType": "NamedRange",
    "primaryKey": "entityId"
  },
  "project-workbook-to-envelope": {
    "objectType": "WireEnvelope",
    "primaryKey": "entityId"
  },
  "rehydrate-wire-envelope": {
    "objectType": "WireEnvelope",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
