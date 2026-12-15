import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sheets under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkbook = defineObject({
  apiName: "Workbook",
  displayName: "Workbook",
  pluralDisplayName: "Workbooks",
  description: "Top-level spreadsheet artifact containing tabs, named ranges, and chart descriptors, projected via the Kotoba office envelope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    resourceKind: str(),
    envelopeFormat: str(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTab = defineObject({
  apiName: "Tab",
  displayName: "Tab",
  pluralDisplayName: "Tabs",
  description: "A single worksheet tab within a workbook, identified by a string id.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tabId: str(),
    tabName: str(),
    tabIndex: int(),
    isVisible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundedCell = defineObject({
  apiName: "BoundedCell",
  displayName: "Bounded Cell",
  pluralDisplayName: "Bounded Cells",
  description: "A single cell within a tab, carrying a value, optional formula, and style metadata. Cell addresses are represented as [row col] vectors in the model and as strings on the wire.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellAddress: str(),
    cellValue: str(),
    formulaText: str(),
    styleMetadata: str(),
    isFormulaCell: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNamedRange = defineObject({
  apiName: "NamedRange",
  displayName: "Named Range",
  pluralDisplayName: "Named Ranges",
  description: "A named reference to a contiguous range of cells, identified by a string id that must survive wire projection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rangeId: str(),
    rangeName: str(),
    startRow: int(),
    startCol: int(),
    endRow: int(),
    endCol: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChartDescriptor = defineObject({
  apiName: "ChartDescriptor",
  displayName: "Chart Descriptor",
  pluralDisplayName: "Chart Descriptors",
  description: "Metadata describing a chart embedded in a workbook tab, including type and data source references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chartType: str(),
    chartTitle: str(),
    dataSourceRange: str(),
    hasLegend: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireEnvelope = defineObject({
  apiName: "WireEnvelope",
  displayName: "Wire Envelope",
  pluralDisplayName: "Wire Envelopes",
  description: "The Kotoba office envelope projection of a workbook, using application/json and the :sheets/workbook resource kind. This is a lossy projection requiring rehydration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeType: str(),
    contentType: str(),
    isRehydrated: bool(),
    projectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkbookContainsTab = defineLink({
  apiName: "workbookContainsTab",
  one: {
    object: objWorkbook,
    metadata: {
      apiName: "tabs",
      displayName: "tabs",
      pluralDisplayName: "tabs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTab,
    metadata: {
      apiName: "parentWorkbook",
      displayName: "parentWorkbook",
      pluralDisplayName: "parentWorkbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTabContainsBoundedCell = defineLink({
  apiName: "tabContainsBoundedCell",
  one: {
    object: objTab,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedCell,
    metadata: {
      apiName: "parentTab",
      displayName: "parentTab",
      pluralDisplayName: "parentTab",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTabContainsNamedRange = defineLink({
  apiName: "tabContainsNamedRange",
  one: {
    object: objTab,
    metadata: {
      apiName: "namedRanges",
      displayName: "namedRanges",
      pluralDisplayName: "namedRanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNamedRange,
    metadata: {
      apiName: "parentTab",
      displayName: "parentTab",
      pluralDisplayName: "parentTab",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTabContainsChartDescriptor = defineLink({
  apiName: "tabContainsChartDescriptor",
  one: {
    object: objTab,
    metadata: {
      apiName: "charts",
      displayName: "charts",
      pluralDisplayName: "charts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChartDescriptor,
    metadata: {
      apiName: "parentTab",
      displayName: "parentTab",
      pluralDisplayName: "parentTab",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkbookProjectedToWireEnvelope = defineLink({
  apiName: "workbookProjectedToWireEnvelope",
  one: {
    object: objWorkbook,
    metadata: {
      apiName: "envelopes",
      displayName: "envelopes",
      pluralDisplayName: "envelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireEnvelope,
    metadata: {
      apiName: "sourceWorkbook",
      displayName: "sourceWorkbook",
      pluralDisplayName: "sourceWorkbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWorkbook = defineCreateObjectAction({
  objectType: objWorkbook,
  apiName: "create-workbook",
  displayName: "Create Workbook",
  description: "Creates a new workbook entity with the given title and resource kind, initializing it as empty with no tabs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    resourceKind: reqStr(),
    envelopeFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddTabToWorkbook = defineCreateObjectAction({
  objectType: objTab,
  apiName: "add-tab-to-workbook",
  displayName: "Add Tab to Workbook",
  description: "Adds a new tab to an existing workbook, assigning the next available tab index and a unique string tab id.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tabId: reqStr(),
    tabName: reqStr(),
    tabIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSetBoundedCellValue = defineCreateObjectAction({
  objectType: objBoundedCell,
  apiName: "set-bounded-cell-value",
  displayName: "Set Bounded Cell Value",
  description: "Updates the cell value or formula text of a bounded cell within a tab, respecting the bounded-cell-table-v1 migration schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellAddress: reqStr(),
    cellValue: reqStr(),
    formulaText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineNamedRange = defineCreateObjectAction({
  objectType: objNamedRange,
  apiName: "define-named-range",
  displayName: "Define Named Range",
  description: "Creates a named range on a tab with the specified row/column boundaries, ensuring the range id is a stable string.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rangeId: reqStr(),
    rangeName: reqStr(),
    startRow: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProjectWorkbookToEnvelope = defineCreateObjectAction({
  objectType: objWireEnvelope,
  apiName: "project-workbook-to-envelope",
  displayName: "Project Workbook to Wire Envelope",
  description: "Projects a workbook into the Kotoba office wire envelope format, producing a lossy JSON projection that requires rehydration for full fidelity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeType: reqStr(),
    contentType: reqStr(),
    isRehydrated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRehydrateWireEnvelope = defineCreateObjectAction({
  objectType: objWireEnvelope,
  apiName: "rehydrate-wire-envelope",
  displayName: "Rehydrate Wire Envelope",
  description: "Rehydrates a projected wire envelope back into the full workbook model, restoring cell address vectors and typed identifiers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeType: reqStr(),
    contentType: reqStr(),
    isRehydrated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
