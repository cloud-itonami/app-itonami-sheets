import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addTabToWorkbook {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVisible: {
      displayName: 'IsVisible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tabId: {
      displayName: 'TabId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tabIndex: {
      displayName: 'TabIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    tabName: {
      displayName: 'TabName';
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
   * Adds a new tab to an existing workbook, assigning the next available tab index and a unique string tab id.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVisible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tabId: ActionParam.PrimitiveType<'string'>;

    readonly tabIndex: ActionParam.PrimitiveType<'integer'>;

    readonly tabName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new tab to an existing workbook, assigning the next available tab index and a unique string tab id.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addTabToWorkbook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addTabToWorkbook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new tab to an existing workbook, assigning the next available tab index and a unique string tab id.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVisible]
 * @param {ActionParam.PrimitiveType<"string">} tabId
 * @param {ActionParam.PrimitiveType<"integer">} tabIndex
 * @param {ActionParam.PrimitiveType<"string">} tabName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface addTabToWorkbook extends ActionDefinition<addTabToWorkbook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addTabToWorkbook';
    description: 'Adds a new tab to an existing workbook, assigning the next available tab index and a unique string tab id.';
    displayName: 'Add Tab to Workbook';
    modifiedEntities: {
      Tab: {
        created: true;
        modified: false;
      };
    };
    parameters: addTabToWorkbook.ParamsDefinition;
    rid: 'ri.action.add-tab-to-workbook';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-tab-to-workbook';

    signatures: addTabToWorkbook.Signatures;
  };
  apiName: 'addTabToWorkbook';
  type: 'action';
  unsanitizedApiName: 'add-tab-to-workbook';
  osdkMetadata: typeof $osdkMetadata;
}

export const addTabToWorkbook: addTabToWorkbook = {
  apiName: 'addTabToWorkbook',
  type: 'action',
  unsanitizedApiName: 'add-tab-to-workbook',
  osdkMetadata: $osdkMetadata,
};
