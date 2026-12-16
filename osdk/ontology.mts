import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkbook = defineObject({
  apiName: "Workbook",
  displayName: "Workbook",
  pluralDisplayName: "Workbooks",
  description: "Top-level spreadsheet artifact containing tabs, named ranges, and chart descriptors. Mirrors the kotoba-lang/sheets model.cljk workbook record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    tabCount: int(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTab = defineObject({
  apiName: "Tab",
  displayName: "Tab",
  pluralDisplayName: "Tabs",
  description: "A single worksheet tab within a workbook, identified by a stable string id. Corresponds to the Tab record in model.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tabId: str(),
    tabName: str(),
    cellCount: int(),
    isDefault: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundedCell = defineObject({
  apiName: "BoundedCell",
  displayName: "Bounded Cell",
  pluralDisplayName: "Bounded Cells",
  description: "A single cell with a bounded value, formula, or style metadata. Maps to the BoundedCell record in bounded_cells.kotoba.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellAddress: str(),
    rawValue: str(),
    formulaText: str(),
    numericValue: dbl(),
    hasStyle: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNamedRange = defineObject({
  apiName: "NamedRange",
  displayName: "Named Range",
  pluralDisplayName: "Named Ranges",
  description: "A named reference to a contiguous range of cells, used for formulas and chart data sources. Corresponds to the NamedRange record in model.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rangeName: str(),
    startRow: int(),
    startCol: int(),
    endRow: int(),
    endCol: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChartDescriptor = defineObject({
  apiName: "ChartDescriptor",
  displayName: "Chart Descriptor",
  pluralDisplayName: "Chart Descriptors",
  description: "Metadata describing a chart embedded in a workbook tab, including type, data source, and axis labels. Maps to the ChartDescriptor record in chart.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chartType: str(),
    dataSourceRange: str(),
    titleText: str(),
    hasLegend: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireEnvelope = defineObject({
  apiName: "WireEnvelope",
  displayName: "Wire Envelope",
  pluralDisplayName: "Wire Envelopes",
  description: "Lossy projection of a workbook into the Kotoba office envelope wire format (application/json, :sheets/workbook resource kind). Used for serialization and round-trip via wire.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceKind: str(),
    contentType: str(),
    payloadSize: int(),
    isRehydratable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkWorkbookDefinesNamedRange = defineLink({
  apiName: "workbookDefinesNamedRange",
  one: {
    object: objWorkbook,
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
      apiName: "parentWorkbook",
      displayName: "parentWorkbook",
      pluralDisplayName: "parentWorkbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTabContainsChart = defineLink({
  apiName: "tabContainsChart",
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

export const linkWorkbookProjectedToEnvelope = defineLink({
  apiName: "workbookProjectedToEnvelope",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiSheetsWorkbookToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSheetsWorkbookGovernedRecords",
      displayName: "itonamiSheetsWorkbookGovernedRecords",
      pluralDisplayName: "itonamiSheetsWorkbookGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbook,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiSheetsWorkbookToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSheetsWorkbookDomainItems",
      displayName: "itonamiSheetsWorkbookDomainItems",
      pluralDisplayName: "itonamiSheetsWorkbookDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbook,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateWorkbook = defineCreateObjectAction({
  objectType: objWorkbook,
  apiName: "create-workbook",
  displayName: "Create Workbook",
  description: "Creates a new workbook artifact with a title and initial empty tab. Mirrors the createWorkbook action in osdk/sdk/ontology/actions/createWorkbook.ts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    tabCount: reqInt(),
    lastModified: reqTs(),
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
  description: "Appends a new tab to an existing workbook. Mirrors the addTabToWorkbook action in osdk/sdk/ontology/actions/addTabToWorkbook.ts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tabId: reqStr(),
    tabName: reqStr(),
    cellCount: reqInt(),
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
  description: "Registers a named range on a workbook with explicit start/end row and column bounds. Mirrors the defineNamedRange action in osdk/sdk/ontology/actions/defineNamedRange.ts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rangeName: reqStr(),
    startRow: reqInt(),
    startCol: reqInt(),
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
  description: "Updates the raw value or formula of a bounded cell within a tab. Mirrors the setBoundedCellValue action in osdk/sdk/ontology/actions/setBoundedCellValue.ts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellAddress: reqStr(),
    rawValue: reqStr(),
    formulaText: reqStr(),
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
  displayName: "Project Workbook to Envelope",
  description: "Serializes a workbook into the Kotoba office wire envelope format. Mirrors the projectWorkbookToEnvelope action in osdk/sdk/ontology/actions/projectWorkbookToEnvelope.ts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceKind: reqStr(),
    contentType: reqStr(),
    payloadSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRehydrateWireEnvelope = defineCreateObjectAction({
  objectType: objWorkbook,
  apiName: "rehydrate-wire-envelope",
  displayName: "Rehydrate Wire Envelope",
  description: "Reads a wire envelope and reconstructs the full workbook model. Mirrors the rehydrateWireEnvelope action in osdk/sdk/ontology/actions/rehydrateWireEnvelope.ts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    tabCount: reqInt(),
    lastModified: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
