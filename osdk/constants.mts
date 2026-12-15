export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9601" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.garmentcareregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9601" as const;
export const ONTOLOGY_DISPLAY_NAME = "Garment Care Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9601 washing and dry-cleaning operations covering garment intake, regulatory assessment, solvent certification, process execution, and garment return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/garment-care-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GarmentIntakeRecord": "entityId",
  "RegulatoryAssessment": "entityId",
  "SolventCertification": "entityId",
  "CleaningProcess": "entityId",
  "GarmentReturnRecord": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-garment-intake": {
    "objectType": "GarmentIntakeRecord",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "renew-solvent-certification": {
    "objectType": "SolventCertification",
    "primaryKey": "entityId"
  },
  "execute-cleaning-process": {
    "objectType": "CleaningProcess",
    "primaryKey": "entityId"
  },
  "record-garment-return": {
    "objectType": "GarmentReturnRecord",
    "primaryKey": "entityId"
  },
  "deactivate-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
