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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lca under ADR-2608130100 and ADR-0093.",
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

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Public Procurement Registration",
  pluralDisplayName: "Public Procurement Registrations",
  description: "A registration record filed with the Director of Public Procurement under the Public Procurement Act Cap. 15 for a market-entry operator seeking government contract eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    submissionDate: ts(),
    status: str(),
    boardApprovalDate: ts(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessLicense = defineObject({
  apiName: "BusinessLicense",
  displayName: "Local Business & Tax License",
  pluralDisplayName: "Local Business & Tax Licenses",
  description: "A business or tax registration license issued by the Inland Revenue Department of Saint Lucia for operating within the jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    issueDate: ts(),
    expiryDate: ts(),
    taxCategory: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryObligation = defineObject({
  apiName: "RegulatoryObligation",
  displayName: "Regulatory Obligation",
  pluralDisplayName: "Regulatory Obligations",
  description: "A specific regulatory requirement or statute obligation derived from the Revised Laws of Saint Lucia that an operator must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteReference: str(),
    obligationType: str(),
    deadline: ts(),
    isFulfilled: bool(),
    severity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Market-Entry Compliance Governor",
  pluralDisplayName: "Market-Entry Compliance Governors",
  description: "An automated governance entity that monitors, validates, and enforces compliance rules for market-entry operators in Saint Lucia.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorVersion: str(),
    lastAuditTimestamp: ts(),
    auditScore: dbl(),
    isEnforcing: bool(),
    jurisdictionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry lifecycle for an operator, from initial registration through full compliance and contract award.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startDate: ts(),
    endDate: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteFact = defineObject({
  apiName: "StatuteFact",
  displayName: "Statute Fact",
  pluralDisplayName: "Statute Facts",
  description: "A structured fact extracted from the Revised Laws of Saint Lucia, representing a legal provision relevant to market-entry compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: str(),
    sectionReference: str(),
    factSummary: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorMonitorsRegistration = defineLink({
  apiName: "governorMonitorsRegistration",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "monitoredRegistrations",
      displayName: "monitoredRegistrations",
      pluralDisplayName: "monitoredRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "monitoringGovernor",
      displayName: "monitoringGovernor",
      pluralDisplayName: "monitoringGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationRequiresLicense = defineLink({
  apiName: "registrationRequiresLicense",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "requiredLicenses",
      displayName: "requiredLicenses",
      pluralDisplayName: "requiredLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessLicense,
    metadata: {
      apiName: "supportingRegistration",
      displayName: "supportingRegistration",
      pluralDisplayName: "supportingRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationDerivedFromStatute = defineLink({
  apiName: "obligationDerivedFromStatute",
  one: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "sourceStatuteFacts",
      displayName: "sourceStatuteFacts",
      pluralDisplayName: "sourceStatuteFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteFact,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsObligation = defineLink({
  apiName: "phaseContainsObligation",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phaseObligations",
      displayName: "phaseObligations",
      pluralDisplayName: "phaseObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEnforcesPhase = defineLink({
  apiName: "governorEnforcesPhase",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "enforcingGovernor",
      displayName: "enforcingGovernor",
      pluralDisplayName: "enforcingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Creates a new procurement registration record and sets initial status to pending for review by the Central Public Procurement Board.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    submissionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "approve-registration",
  displayName: "Approve Registration",
  description: "Transitions a pending procurement registration to approved status, granting the operator eligibility to bid on public contracts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    submissionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-compliance-audit",
  displayName: "Run Compliance Audit",
  description: "Executes a full compliance audit against all active obligations and updates the governor's audit score and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorVersion: reqStr(),
    lastAuditTimestamp: reqTs(),
    auditScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Marks the current phase as complete and transitions the operator to the next sequential phase in the market-entry lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillRegulatoryObligation = defineCreateObjectAction({
  objectType: objRegulatoryObligation,
  apiName: "fulfill-regulatory-obligation",
  displayName: "Fulfill Regulatory Obligation",
  description: "Marks a regulatory obligation as fulfilled, recording the completion timestamp and updating the compliance audit score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteReference: reqStr(),
    obligationType: reqStr(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
