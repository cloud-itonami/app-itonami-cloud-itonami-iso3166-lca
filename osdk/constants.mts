export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lca" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166lca" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lca" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saint Lucia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Saint Lucia procurement registration, business licensing, and regulatory governance under ISO 3166 code LCA." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-lca-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "BusinessLicense": "entityId",
  "RegulatoryObligation": "entityId",
  "ComplianceGovernor": "entityId",
  "MarketEntryPhase": "entityId",
  "StatuteFact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "approve-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "run-compliance-audit": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "fulfill-regulatory-obligation": {
    "objectType": "RegulatoryObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
