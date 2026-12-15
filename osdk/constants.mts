export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kafun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kafun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kafunpollenremediation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKafun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kafun Pollen Remediation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Assessment-only ontology that models stand-level pollen burden, remediation route proposals, and verdict outcomes for the Itonami public-operations restoration plane." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kafun-pollen-remediation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PollenStand": "standId",
  "RemediationRoute": "routeId",
  "RemediationVerdict": "verdictId",
  "PollenAggregate": "aggregateId",
  "RemediationMethod": "methodId",
  "AssessmentRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "propose-remediation-route": {
    "objectType": "RemediationRoute",
    "primaryKey": "routeId"
  },
  "issue-remediation-verdict": {
    "objectType": "RemediationVerdict",
    "primaryKey": "verdictId"
  },
  "start-assessment-run": {
    "objectType": "AssessmentRun",
    "primaryKey": "runId"
  },
  "complete-assessment-run": {
    "objectType": "AssessmentRun",
    "primaryKey": "runId"
  },
  "register-pollen-aggregate": {
    "objectType": "PollenAggregate",
    "primaryKey": "aggregateId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
