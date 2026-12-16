import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace projectWorkbookToEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contentType: {
      displayName: 'ContentType';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRehydratable: {
      displayName: 'IsRehydratable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    payloadSize: {
      displayName: 'PayloadSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceKind: {
      displayName: 'ResourceKind';
      multiplicity: false;
      nullable: false;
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
   * Serializes a workbook into the Kotoba office wire envelope format. Mirrors the projectWorkbookToEnvelope action in osdk/sdk/ontology/actions/projectWorkbookToEnvelope.ts.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRehydratable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly payloadSize: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceKind: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Serializes a workbook into the Kotoba office wire envelope format. Mirrors the projectWorkbookToEnvelope action in osdk/sdk/ontology/actions/projectWorkbookToEnvelope.ts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: projectWorkbookToEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<projectWorkbookToEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Serializes a workbook into the Kotoba office wire envelope format. Mirrors the projectWorkbookToEnvelope action in osdk/sdk/ontology/actions/projectWorkbookToEnvelope.ts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRehydratable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} payloadSize
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} resourceKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface projectWorkbookToEnvelope extends ActionDefinition<projectWorkbookToEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'projectWorkbookToEnvelope';
    description: 'Serializes a workbook into the Kotoba office wire envelope format. Mirrors the projectWorkbookToEnvelope action in osdk/sdk/ontology/actions/projectWorkbookToEnvelope.ts.';
    displayName: 'Project Workbook to Envelope';
    modifiedEntities: {
      WireEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: projectWorkbookToEnvelope.ParamsDefinition;
    rid: 'ri.action.project-workbook-to-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'project-workbook-to-envelope';

    signatures: projectWorkbookToEnvelope.Signatures;
  };
  apiName: 'projectWorkbookToEnvelope';
  type: 'action';
  unsanitizedApiName: 'project-workbook-to-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const projectWorkbookToEnvelope: projectWorkbookToEnvelope = {
  apiName: 'projectWorkbookToEnvelope',
  type: 'action',
  unsanitizedApiName: 'project-workbook-to-envelope',
  osdkMetadata: $osdkMetadata,
};
