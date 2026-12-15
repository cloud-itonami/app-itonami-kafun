import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPollenAggregate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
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
    regionalIndex: {
      displayName: 'RegionalIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceLabel: {
      displayName: 'SourceLabel';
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
    year: {
      displayName: 'Year';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Register a new annual pollen aggregate record from the public-aggregates data source.
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regionalIndex: ActionParam.PrimitiveType<'double'>;

    readonly sourceLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly year: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new annual pollen aggregate record from the public-aggregates data source.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPollenAggregate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPollenAggregate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new annual pollen aggregate record from the public-aggregates data source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} regionalIndex
 * @param {ActionParam.PrimitiveType<"string">} sourceLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} year
 */
export interface registerPollenAggregate extends ActionDefinition<registerPollenAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPollenAggregate';
    description: 'Register a new annual pollen aggregate record from the public-aggregates data source.';
    displayName: 'Register Pollen Aggregate';
    modifiedEntities: {
      PollenAggregate: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPollenAggregate.ParamsDefinition;
    rid: 'ri.action.register-pollen-aggregate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-pollen-aggregate';

    signatures: registerPollenAggregate.Signatures;
  };
  apiName: 'registerPollenAggregate';
  type: 'action';
  unsanitizedApiName: 'register-pollen-aggregate';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPollenAggregate: registerPollenAggregate = {
  apiName: 'registerPollenAggregate',
  type: 'action',
  unsanitizedApiName: 'register-pollen-aggregate',
  osdkMetadata: $osdkMetadata,
};
