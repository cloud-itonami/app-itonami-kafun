import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PollenAggregate } from './PollenAggregate.js';
import type { AssessmentRun } from './AssessmentRun.js';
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
    | 'areaHectares'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'dominantSpecies'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastSurveyTimestamp'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'runId'
    | 'standId'
    | 'standName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly aggregates: PollenAggregate.ObjectSet;
    readonly assessmentRun: $SingleLinkAccessor<AssessmentRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaHectares'
     */
    readonly areaHectares: $PropType['double'] | undefined;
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
     *   display name: 'LastSurveyTimestamp'
     */
    readonly lastSurveyTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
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
    description: 'A forest stand under pollen monitoring within the restoration domain.';
    displayName: 'Pollen Stand';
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
      aggregates: $ObjectMetadata.Link<PollenAggregate, true>;
      assessmentRun: $ObjectMetadata.Link<AssessmentRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaHectares'
       */
      areaHectares: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'LastSurveyTimestamp'
       */
      lastSurveyTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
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
