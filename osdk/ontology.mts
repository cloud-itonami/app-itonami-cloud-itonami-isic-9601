import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9601 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGarmentIntakeRecord = defineObject({
  apiName: "GarmentIntakeRecord",
  displayName: "Garment Intake Record",
  pluralDisplayName: "Garment Intake Records",
  description: "A single garment submitted for washing or dry-cleaning, capturing fabric type, condition, and customer metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    garmentType: str(),
    fabricMaterial: str(),
    intakeTimestamp: ts(),
    conditionGrade: str(),
    isFurProduct: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A compliance evaluation against ISIC 9601 and local environmental/health regulations for a given garment-care operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    violationCount: int(),
    isCompliant: bool(),
    regulatoryBody: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSolventCertification = defineObject({
  apiName: "SolventCertification",
  displayName: "Solvent Handling Certification",
  pluralDisplayName: "Solvent Handling Certifications",
  description: "A certification record verifying that solvent-handling equipment and procedures meet safety and environmental standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    solventType: str(),
    certificationExpiry: ts(),
    emissionLevel: dbl(),
    isCertified: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningProcess = defineObject({
  apiName: "CleaningProcess",
  displayName: "Cleaning Process",
  pluralDisplayName: "Cleaning Processes",
  description: "An executed cleaning or dry-cleaning process applied to a garment, tracking parameters, duration, and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processMethod: str(),
    durationMinutes: int(),
    temperatureCelsius: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGarmentReturnRecord = defineObject({
  apiName: "GarmentReturnRecord",
  displayName: "Garment Return Record",
  pluralDisplayName: "Garment Return Records",
  description: "A record documenting the return of a cleaned garment to the owner, including quality verification and handoff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    returnTimestamp: ts(),
    qualityVerified: bool(),
    damageNotes: str(),
    returnCondition: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A registered operator or facility profile authorized to perform garment-care operations under ISIC 9601.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    facilityCapacity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeAssessedBy = defineLink({
  apiName: "intakeAssessedBy",
  one: {
    object: objGarmentIntakeRecord,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessAppliedTo = defineLink({
  apiName: "processAppliedTo",
  one: {
    object: objCleaningProcess,
    metadata: {
      apiName: "processedGarments",
      displayName: "processedGarments",
      pluralDisplayName: "processedGarments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGarmentIntakeRecord,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificationCovers = defineLink({
  apiName: "certificationCovers",
  one: {
    object: objSolventCertification,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReturnFollowsProcess = defineLink({
  apiName: "returnFollowsProcess",
  one: {
    object: objGarmentReturnRecord,
    metadata: {
      apiName: "returns",
      displayName: "returns",
      pluralDisplayName: "returns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningProcess,
    metadata: {
      apiName: "process",
      displayName: "process",
      pluralDisplayName: "process",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorExecutes = defineLink({
  apiName: "operatorExecutes",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "executedProcesses",
      displayName: "executedProcesses",
      pluralDisplayName: "executedProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningProcess,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGarmentIntake = defineCreateObjectAction({
  objectType: objGarmentIntakeRecord,
  apiName: "register-garment-intake",
  displayName: "Register Garment Intake",
  description: "Create a new garment intake record when a garment is received for processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    garmentType: reqStr(),
    fabricMaterial: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "File a compliance assessment against ISIC 9601 standards for an operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewSolventCertification = defineCreateObjectAction({
  objectType: objSolventCertification,
  apiName: "renew-solvent-certification",
  displayName: "Renew Solvent Certification",
  description: "Renew or reissue a solvent-handling certification before expiry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    solventType: reqStr(),
    certificationExpiry: reqTs(),
    emissionLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteCleaningProcess = defineCreateObjectAction({
  objectType: objCleaningProcess,
  apiName: "execute-cleaning-process",
  displayName: "Execute Cleaning Process",
  description: "Initiate and track a cleaning or dry-cleaning process for a garment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processMethod: reqStr(),
    durationMinutes: reqInt(),
    temperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGarmentReturn = defineCreateObjectAction({
  objectType: objGarmentReturnRecord,
  apiName: "record-garment-return",
  displayName: "Record Garment Return",
  description: "Log the return of a cleaned garment with quality verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    returnTimestamp: reqTs(),
    qualityVerified: reqBool(),
    damageNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "deactivate-operator-profile",
  displayName: "Deactivate Operator Profile",
  description: "Mark an operator profile as inactive due to license revocation or voluntary withdrawal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
