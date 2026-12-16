export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kafun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kafun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kafunpollenremediation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKafun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kafun Pollen Remediation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed assessment-only ontology that transforms aggregate stand-level pollen burden into bounded restoration routes without performing forestry work or tracking individual health data." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kafunPollenRemediationToRepositoryAnchor",
    "fromObject": "PollenAggregate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kafunPollenRemediationToCanonicalParent",
    "fromObject": "PollenAggregate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/kafun-pollen-remediation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PollenAggregate": "aggregateId",
  "PollenStand": "standId",
  "AssessmentRun": "runId",
  "RemediationRoute": "routeId",
  "RemediationMethod": "methodId",
  "RemediationVerdict": "verdictId"
} as const;
export const ACTION_BINDINGS = {
  "register-pollen-aggregate": {
    "objectType": "PollenAggregate",
    "primaryKey": "aggregateId"
  },
  "start-assessment-run": {
    "objectType": "AssessmentRun",
    "primaryKey": "runId"
  },
  "propose-remediation-route": {
    "objectType": "RemediationRoute",
    "primaryKey": "routeId"
  },
  "issue-remediation-verdict": {
    "objectType": "RemediationVerdict",
    "primaryKey": "verdictId"
  },
  "complete-assessment-run": {
    "objectType": "AssessmentRun",
    "primaryKey": "runId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
