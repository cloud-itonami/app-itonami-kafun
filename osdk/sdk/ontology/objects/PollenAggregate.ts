import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PollenStand } from './PollenStand.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'dataQualityFlag'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'measurementTimestamp'
    | 'measurementYear'
    | 'ontologyVerificationState'
    | 'pollenDensityIndex'
    | 'repositoryAnchorId'
    | 'standId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly stand: $SingleLinkAccessor<PollenStand>;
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
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataQualityFlag'
     */
    readonly dataQualityFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'MeasurementTimestamp'
     */
    readonly measurementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementYear'
     */
    readonly measurementYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PollenDensityIndex'
     */
    readonly pollenDensityIndex: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'] | undefined;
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
    description: 'Annual pollen burden measurement aggregated at stand level from public data sources.';
    displayName: 'Pollen Aggregate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      stand: $ObjectMetadata.Link<PollenStand, false>;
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
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataQualityFlag'
       */
      dataQualityFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MeasurementTimestamp'
       */
      measurementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementYear'
       */
      measurementYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PollenDensityIndex'
       */
      pollenDensityIndex: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'nullable', 'single'>;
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
