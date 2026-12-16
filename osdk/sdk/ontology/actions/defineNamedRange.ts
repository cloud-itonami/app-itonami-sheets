import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace defineNamedRange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    endCol: {
      displayName: 'EndCol';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    endRow: {
      displayName: 'EndRow';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rangeName: {
      displayName: 'RangeName';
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
    startCol: {
      displayName: 'StartCol';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startRow: {
      displayName: 'StartRow';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Registers a named range on a workbook with explicit start/end row and column bounds. Mirrors the defineNamedRange action in osdk/sdk/ontology/actions/defineNamedRange.ts.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endCol?: ActionParam.PrimitiveType<'integer'> | null;

    readonly endRow?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly rangeName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startCol: ActionParam.PrimitiveType<'integer'>;

    readonly startRow: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a named range on a workbook with explicit start/end row and column bounds. Mirrors the defineNamedRange action in osdk/sdk/ontology/actions/defineNamedRange.ts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: defineNamedRange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<defineNamedRange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a named range on a workbook with explicit start/end row and column bounds. Mirrors the defineNamedRange action in osdk/sdk/ontology/actions/defineNamedRange.ts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [endCol]
 * @param {ActionParam.PrimitiveType<"integer">} [endRow]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} rangeName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} startCol
 * @param {ActionParam.PrimitiveType<"integer">} startRow
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface defineNamedRange extends ActionDefinition<defineNamedRange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'defineNamedRange';
    description: 'Registers a named range on a workbook with explicit start/end row and column bounds. Mirrors the defineNamedRange action in osdk/sdk/ontology/actions/defineNamedRange.ts.';
    displayName: 'Define Named Range';
    modifiedEntities: {
      NamedRange: {
        created: true;
        modified: false;
      };
    };
    parameters: defineNamedRange.ParamsDefinition;
    rid: 'ri.action.define-named-range';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'define-named-range';

    signatures: defineNamedRange.Signatures;
  };
  apiName: 'defineNamedRange';
  type: 'action';
  unsanitizedApiName: 'define-named-range';
  osdkMetadata: typeof $osdkMetadata;
}

export const defineNamedRange: defineNamedRange = {
  apiName: 'defineNamedRange',
  type: 'action',
  unsanitizedApiName: 'define-named-range',
  osdkMetadata: $osdkMetadata,
};
