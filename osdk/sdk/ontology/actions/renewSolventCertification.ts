import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewSolventCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    emissionLevel: {
      displayName: 'EmissionLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    solventType: {
      displayName: 'SolventType';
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
   * Renew or reissue a solvent-handling certification before expiry.
   */
  export interface Params {
    readonly certificationExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionLevel: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly solventType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renew or reissue a solvent-handling certification before expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewSolventCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewSolventCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renew or reissue a solvent-handling certification before expiry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationExpiry
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} emissionLevel
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} solventType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewSolventCertification extends ActionDefinition<renewSolventCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewSolventCertification';
    description: 'Renew or reissue a solvent-handling certification before expiry.';
    displayName: 'Renew Solvent Certification';
    modifiedEntities: {
      SolventCertification: {
        created: true;
        modified: false;
      };
    };
    parameters: renewSolventCertification.ParamsDefinition;
    rid: 'ri.action.renew-solvent-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-solvent-certification';

    signatures: renewSolventCertification.Signatures;
  };
  apiName: 'renewSolventCertification';
  type: 'action';
  unsanitizedApiName: 'renew-solvent-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewSolventCertification: renewSolventCertification = {
  apiName: 'renewSolventCertification',
  type: 'action',
  unsanitizedApiName: 'renew-solvent-certification',
  osdkMetadata: $osdkMetadata,
};
