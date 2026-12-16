import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPollenAggregate = defineObject({
  apiName: "PollenAggregate",
  displayName: "Pollen Aggregate",
  pluralDisplayName: "Pollen Aggregates",
  description: "Annual pollen burden measurement aggregated at stand level from public data sources.",
  primaryKeyPropertyApiName: "aggregateId",
  titlePropertyApiName: "aggregateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    aggregateId: str(),
    standId: str(),
    pollenDensityIndex: dbl(),
    measurementYear: int(),
    measurementTimestamp: ts(),
    dataQualityFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPollenStand = defineObject({
  apiName: "PollenStand",
  displayName: "Pollen Stand",
  pluralDisplayName: "Pollen Stands",
  description: "A forest stand under pollen monitoring within the restoration domain.",
  primaryKeyPropertyApiName: "standId",
  titlePropertyApiName: "standId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standId: str(),
    standName: str(),
    areaHectares: dbl(),
    dominantSpecies: str(),
    lastSurveyTimestamp: ts(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssessmentRun = defineObject({
  apiName: "AssessmentRun",
  displayName: "Assessment Run",
  pluralDisplayName: "Assessment Runs",
  description: "A governed assessment execution that evaluates pollen burden and proposes remediation routes.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationRoute = defineObject({
  apiName: "RemediationRoute",
  displayName: "Remediation Route",
  pluralDisplayName: "Remediation Routes",
  description: "A bounded restoration route proposal derived from assessment findings.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeDescription: str(),
    estimatedDurationDays: int(),
    resourceEstimate: dbl(),
    proposedAt: ts(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationMethod = defineObject({
  apiName: "RemediationMethod",
  displayName: "Remediation Method",
  pluralDisplayName: "Remediation Methods",
  description: "A cataloged restoration method available for inclusion in remediation routes.",
  primaryKeyPropertyApiName: "methodId",
  titlePropertyApiName: "methodId",
  implementsInterfaces: interfaceMapping,
  properties: {
    methodId: str(),
    methodName: str(),
    methodCategory: str(),
    isApproved: bool(),
    approvalTimestamp: ts(),
    routeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationVerdict = defineObject({
  apiName: "RemediationVerdict",
  displayName: "Remediation Verdict",
  pluralDisplayName: "Remediation Verdicts",
  description: "A governance verdict issued on a proposed remediation route.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    verdictOutcome: str(),
    verdictRationale: str(),
    issuedAt: ts(),
    isBinding: bool(),
    routeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStandHasAggregate = defineLink({
  apiName: "standHasAggregate",
  one: {
    object: objPollenStand,
    metadata: {
      apiName: "aggregates",
      displayName: "aggregates",
      pluralDisplayName: "aggregates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPollenAggregate,
    metadata: {
      apiName: "stand",
      displayName: "stand",
      pluralDisplayName: "stand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkAssessmentRunCoversStand = defineLink({
  apiName: "assessmentRunCoversStand",
  one: {
    object: objAssessmentRun,
    metadata: {
      apiName: "coveredStands",
      displayName: "coveredStands",
      pluralDisplayName: "coveredStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPollenStand,
    metadata: {
      apiName: "assessmentRun",
      displayName: "assessmentRun",
      pluralDisplayName: "assessmentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkAssessmentRunProposesRoute = defineLink({
  apiName: "assessmentRunProposesRoute",
  one: {
    object: objAssessmentRun,
    metadata: {
      apiName: "proposedRoutes",
      displayName: "proposedRoutes",
      pluralDisplayName: "proposedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationRoute,
    metadata: {
      apiName: "assessmentRun",
      displayName: "assessmentRun",
      pluralDisplayName: "assessmentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRouteIncludesMethod = defineLink({
  apiName: "routeIncludesMethod",
  one: {
    object: objRemediationRoute,
    metadata: {
      apiName: "includedMethods",
      displayName: "includedMethods",
      pluralDisplayName: "includedMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationMethod,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkRouteReceivesVerdict = defineLink({
  apiName: "routeReceivesVerdict",
  one: {
    object: objRemediationRoute,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationVerdict,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kafunPollenRemediationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kafunPollenRemediationGovernedRecords",
      displayName: "kafunPollenRemediationGovernedRecords",
      pluralDisplayName: "kafunPollenRemediationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPollenAggregate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kafunPollenRemediationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kafunPollenRemediationDomainItems",
      displayName: "kafunPollenRemediationDomainItems",
      pluralDisplayName: "kafunPollenRemediationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPollenAggregate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPollenAggregate = defineCreateObjectAction({
  objectType: objPollenAggregate,
  apiName: "register-pollen-aggregate",
  displayName: "Register Pollen Aggregate",
  description: "Registers a new annual pollen burden measurement at stand level from public monitoring data.",
  status: "active",
  parameterConfiguration: {
    aggregateId: reqStr(),
    standId: reqStr(),
    pollenDensityIndex: reqDbl(),
    measurementYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartAssessmentRun = defineCreateObjectAction({
  objectType: objAssessmentRun,
  apiName: "start-assessment-run",
  displayName: "Start Assessment Run",
  description: "Initiates a governed assessment run to evaluate pollen burden across monitored stands.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeRemediationRoute = defineCreateObjectAction({
  objectType: objRemediationRoute,
  apiName: "propose-remediation-route",
  displayName: "Propose Remediation Route",
  description: "Proposes a bounded restoration route based on assessment findings and approved methods.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeDescription: reqStr(),
    estimatedDurationDays: reqInt(),
    resourceEstimate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRemediationVerdict = defineCreateObjectAction({
  objectType: objRemediationVerdict,
  apiName: "issue-remediation-verdict",
  displayName: "Issue Remediation Verdict",
  description: "Issues a governance verdict on a proposed remediation route with rationale.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    verdictOutcome: reqStr(),
    verdictRationale: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteAssessmentRun = defineCreateObjectAction({
  objectType: objAssessmentRun,
  apiName: "complete-assessment-run",
  displayName: "Complete Assessment Run",
  description: "Marks an assessment run as completed and finalizes its validation digest.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
