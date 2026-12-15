import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillRegulatoryObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationType: {
      displayName: 'ObligationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    statuteReference: {
      displayName: 'StatuteReference';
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
   * Marks a regulatory obligation as fulfilled, recording the completion timestamp and updating the compliance audit score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationType: ActionParam.PrimitiveType<'string'>;

    readonly severity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly statuteReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a regulatory obligation as fulfilled, recording the completion timestamp and updating the compliance audit score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillRegulatoryObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillRegulatoryObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a regulatory obligation as fulfilled, recording the completion timestamp and updating the compliance audit score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadline
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} obligationType
 * @param {ActionParam.PrimitiveType<"integer">} [severity]
 * @param {ActionParam.PrimitiveType<"string">} statuteReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillRegulatoryObligation extends ActionDefinition<fulfillRegulatoryObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillRegulatoryObligation';
    description: 'Marks a regulatory obligation as fulfilled, recording the completion timestamp and updating the compliance audit score.';
    displayName: 'Fulfill Regulatory Obligation';
    modifiedEntities: {
      RegulatoryObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillRegulatoryObligation.ParamsDefinition;
    rid: 'ri.action.fulfill-regulatory-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-regulatory-obligation';

    signatures: fulfillRegulatoryObligation.Signatures;
  };
  apiName: 'fulfillRegulatoryObligation';
  type: 'action';
  unsanitizedApiName: 'fulfill-regulatory-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillRegulatoryObligation: fulfillRegulatoryObligation = {
  apiName: 'fulfillRegulatoryObligation',
  type: 'action',
  unsanitizedApiName: 'fulfill-regulatory-obligation',
  osdkMetadata: $osdkMetadata,
};
