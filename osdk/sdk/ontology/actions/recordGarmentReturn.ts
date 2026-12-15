import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGarmentReturn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    damageNotes: {
      displayName: 'DamageNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    qualityVerified: {
      displayName: 'QualityVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    returnCondition: {
      displayName: 'ReturnCondition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Log the return of a cleaned garment with quality verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly damageNotes: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualityVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly returnCondition?: ActionParam.PrimitiveType<'string'> | null;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the return of a cleaned garment with quality verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGarmentReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGarmentReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the return of a cleaned garment with quality verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} damageNotes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} qualityVerified
 * @param {ActionParam.PrimitiveType<"string">} [returnCondition]
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGarmentReturn extends ActionDefinition<recordGarmentReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGarmentReturn';
    description: 'Log the return of a cleaned garment with quality verification.';
    displayName: 'Record Garment Return';
    modifiedEntities: {
      GarmentReturnRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGarmentReturn.ParamsDefinition;
    rid: 'ri.action.record-garment-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-garment-return';

    signatures: recordGarmentReturn.Signatures;
  };
  apiName: 'recordGarmentReturn';
  type: 'action';
  unsanitizedApiName: 'record-garment-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGarmentReturn: recordGarmentReturn = {
  apiName: 'recordGarmentReturn',
  type: 'action',
  unsanitizedApiName: 'record-garment-return',
  osdkMetadata: $osdkMetadata,
};
