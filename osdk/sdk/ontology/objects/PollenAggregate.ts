import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PollenStand } from './PollenStand.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PollenAggregate {
  export type PropertyKeys =
    | 'aggregateId'
    | 'compiledAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'regionalIndex'
    | 'sourceLabel'
    | 'updatedAt'
    | 'validationDigest'
    | 'year';

  export interface Links {
    readonly coveredStands: PollenStand.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CompiledAt'
     */
    readonly compiledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionalIndex'
     */
    readonly regionalIndex: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceLabel'
     */
    readonly sourceLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Year'
     */
    readonly year: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PollenAggregate, PollenAggregate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PollenAggregate.Props = keyof PollenAggregate.Props,
  > = $Osdk.Instance<PollenAggregate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PollenAggregate.Props = keyof PollenAggregate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PollenAggregate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PollenAggregate';
  primaryKeyApiName: 'aggregateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PollenAggregate.ObjectSet;
    props: PollenAggregate.Props;
    linksType: PollenAggregate.Links;
    strictProps: PollenAggregate.StrictProps;
    requiredProps: 'aggregateId';
    apiName: 'PollenAggregate';
    description: 'An annual pollen aggregate record sourced from data/public-aggregates for regional analysis.';
    displayName: 'Pollen Aggregate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveredStands: $ObjectMetadata.Link<PollenStand, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'aggregateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompiledAt'
       */
      compiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionalIndex'
       */
      regionalIndex: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceLabel'
       */
      sourceLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Year'
       */
      year: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PollenAggregate';
    status: 'ACTIVE';
    titleProperty: 'aggregateId';
    type: 'object';
    visibility: undefined;
  };
}

export const PollenAggregate = {
  type: 'object',
  apiName: 'PollenAggregate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'aggregateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PollenAggregate',
  },
} satisfies PollenAggregate & { internalDoNotUseMetadata: { rid: string } } as PollenAggregate;
