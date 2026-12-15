import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueRemediationVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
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
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdictLabel: {
      displayName: 'VerdictLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an assessment verdict on a proposed remediation route using the remediationVerdict lexicon.
   */
  export interface Params {
    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;

    readonly verdictLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an assessment verdict on a proposed remediation route using the remediationVerdict lexicon.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueRemediationVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueRemediationVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an assessment verdict on a proposed remediation route using the remediationVerdict lexicon.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 * @param {ActionParam.PrimitiveType<"string">} verdictLabel
 */
export interface issueRemediationVerdict extends ActionDefinition<issueRemediationVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueRemediationVerdict';
    description: 'Record an assessment verdict on a proposed remediation route using the remediationVerdict lexicon.';
    displayName: 'Issue Remediation Verdict';
    modifiedEntities: {
      RemediationVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: issueRemediationVerdict.ParamsDefinition;
    rid: 'ri.action.issue-remediation-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-remediation-verdict';

    signatures: issueRemediationVerdict.Signatures;
  };
  apiName: 'issueRemediationVerdict';
  type: 'action';
  unsanitizedApiName: 'issue-remediation-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueRemediationVerdict: issueRemediationVerdict = {
  apiName: 'issueRemediationVerdict',
  type: 'action',
  unsanitizedApiName: 'issue-remediation-verdict',
  osdkMetadata: $osdkMetadata,
};
