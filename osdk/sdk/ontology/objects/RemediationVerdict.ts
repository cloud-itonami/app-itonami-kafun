import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RemediationRoute } from './RemediationRoute.js';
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

export namespace RemediationVerdict {
  export type PropertyKeys =
    | 'confidence'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedAt'
    | 'rationale'
    | 'routeId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdictId'
    | 'verdictLabel';

  export interface Links {
    readonly assessedRoute: $SingleLinkAccessor<RemediationRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Confidence'
     */
    readonly confidence: $PropType['double'] | undefined;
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
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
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
     *   display name: 'VerdictId'
     */
    readonly verdictId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VerdictLabel'
     */
    readonly verdictLabel: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RemediationVerdict, RemediationVerdict.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RemediationVerdict.Props = keyof RemediationVerdict.Props,
  > = $Osdk.Instance<RemediationVerdict, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RemediationVerdict.Props = keyof RemediationVerdict.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RemediationVerdict extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RemediationVerdict';
  primaryKeyApiName: 'verdictId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RemediationVerdict.ObjectSet;
    props: RemediationVerdict.Props;
    linksType: RemediationVerdict.Links;
    strictProps: RemediationVerdict.StrictProps;
    requiredProps: 'verdictId';
    apiName: 'RemediationVerdict';
    description: 'An assessment verdict on a proposed remediation route, recorded in the lex/remediationVerdict.edn vocabulary.';
    displayName: 'Remediation Verdict';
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
      assessedRoute: $ObjectMetadata.Link<RemediationRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verdictId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Confidence'
       */
      confidence: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VerdictId'
       */
      verdictId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerdictLabel'
       */
      verdictLabel: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RemediationVerdict';
    status: 'ACTIVE';
    titleProperty: 'verdictId';
    type: 'object';
    visibility: undefined;
  };
}

export const RemediationVerdict = {
  type: 'object',
  apiName: 'RemediationVerdict',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verdictId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RemediationVerdict',
  },
} satisfies RemediationVerdict & { internalDoNotUseMetadata: { rid: string } } as RemediationVerdict;
