import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace setBoundedCellValue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellAddress: {
      displayName: 'CellAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formulaText: {
      displayName: 'FormulaText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasStyle: {
      displayName: 'HasStyle';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    numericValue: {
      displayName: 'NumericValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rawValue: {
      displayName: 'RawValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the raw value or formula of a bounded cell within a tab. Mirrors the setBoundedCellValue action in osdk/sdk/ontology/actions/setBoundedCellValue.ts.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellAddress: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formulaText: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasStyle?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly numericValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly rawValue: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the raw value or formula of a bounded cell within a tab. Mirrors the setBoundedCellValue action in osdk/sdk/ontology/actions/setBoundedCellValue.ts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setBoundedCellValue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setBoundedCellValue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the raw value or formula of a bounded cell within a tab. Mirrors the setBoundedCellValue action in osdk/sdk/ontology/actions/setBoundedCellValue.ts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cellAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formulaText
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasStyle]
 * @param {ActionParam.PrimitiveType<"double">} [numericValue]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} rawValue
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface setBoundedCellValue extends ActionDefinition<setBoundedCellValue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setBoundedCellValue';
    description: 'Updates the raw value or formula of a bounded cell within a tab. Mirrors the setBoundedCellValue action in osdk/sdk/ontology/actions/setBoundedCellValue.ts.';
    displayName: 'Set Bounded Cell Value';
    modifiedEntities: {
      BoundedCell: {
        created: true;
        modified: false;
      };
    };
    parameters: setBoundedCellValue.ParamsDefinition;
    rid: 'ri.action.set-bounded-cell-value';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-bounded-cell-value';

    signatures: setBoundedCellValue.Signatures;
  };
  apiName: 'setBoundedCellValue';
  type: 'action';
  unsanitizedApiName: 'set-bounded-cell-value';
  osdkMetadata: typeof $osdkMetadata;
}

export const setBoundedCellValue: setBoundedCellValue = {
  apiName: 'setBoundedCellValue',
  type: 'action',
  unsanitizedApiName: 'set-bounded-cell-value',
  osdkMetadata: $osdkMetadata,
};
