<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kafun — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kafun-v1`
- **Display Name**: Kafun Pollen Remediation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kafunPollenRemediationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kafunPollenRemediationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PollenAggregate` (PK: `aggregateId`) — Annual pollen burden measurement aggregated at stand level from public data sources.
- `PollenStand` (PK: `standId`) — A forest stand under pollen monitoring within the restoration domain.
- `AssessmentRun` (PK: `runId`) — A governed assessment execution that evaluates pollen burden and proposes remediation routes.
- `RemediationRoute` (PK: `routeId`) — A bounded restoration route proposal derived from assessment findings.
- `RemediationMethod` (PK: `methodId`) — A cataloged restoration method available for inclusion in remediation routes.
- `RemediationVerdict` (PK: `verdictId`) — A governance verdict issued on a proposed remediation route.
