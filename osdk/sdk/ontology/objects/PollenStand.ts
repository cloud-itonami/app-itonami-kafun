import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RemediationRoute } from './RemediationRoute.js';
import type { PollenAggregate } from './PollenAggregate.js';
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

export namespace PollenStand {
  export type PropertyKeys =
    | 'aggregateId'
    | 'areaHectares'
    | 'createdAt'
    | 'dominantSpecies'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastAssessedAt'
    | 'pollenBurdenIndex'
    | 'standId'
    | 'standName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly remediationRoutes: RemediationRoute.ObjectSet;
    readonly sourceAggregate: $SingleLinkAccessor<PollenAggregate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AreaHectares'
     */
    readonly areaHectares: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DominantSpecies'
     */
    readonly dominantSpecies: $PropType['string'] | undefined;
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
     *   display name: 'LastAssessedAt'
     */
    readonly lastAssessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PollenBurdenIndex'
     */
    readonly pollenBurdenIndex: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StandName'
     */
    readonly standName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PollenStand, PollenStand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PollenStand.Props = keyof PollenStand.Props,
  > = $Osdk.Instance<PollenStand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PollenStand.Props = keyof PollenStand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PollenStand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PollenStand';
  primaryKeyApiName: 'standId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PollenStand.ObjectSet;
    props: PollenStand.Props;
    linksType: PollenStand.Links;
    strictProps: PollenStand.StrictProps;
    requiredProps: 'standId';
    apiName: 'PollenStand';
    description: 'An aggregate forest stand unit with measured pollen burden data used as the input to remediation assessment.';
    displayName: 'Pollen Stand';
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
      remediationRoutes: $ObjectMetadata.Link<RemediationRoute, true>;
      sourceAggregate: $ObjectMetadata.Link<PollenAggregate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AreaHectares'
       */
      areaHectares: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DominantSpecies'
       */
      dominantSpecies: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastAssessedAt'
       */
      lastAssessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PollenBurdenIndex'
       */
      pollenBurdenIndex: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandName'
       */
      standName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PollenStand';
    status: 'ACTIVE';
    titleProperty: 'standId';
    type: 'object';
    visibility: undefined;
  };
}

export const PollenStand = {
  type: 'object',
  apiName: 'PollenStand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'standId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PollenStand',
  },
} satisfies PollenStand & { internalDoNotUseMetadata: { rid: string } } as PollenStand;
