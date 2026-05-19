//  type definition for our triage data
export type FlagSeverity = "warning" | "critical";

export interface CdstFlag {
  code: string;
  severity: FlagSeverity;
  message: string;
  evidence: string;
}

export interface Vitals {
  temperatureC: number;
  systolicBp: number;
  diastolicBp: number;
  heartRate: number;
  respiratoryRate: number;
  oxygenSaturation: number;
}

export interface NormalizedTriage {
  encounterId: string;
  patientId: string;
  department: string;
  chiefComplaint: string;
  symptoms: string[];
  vitals: Vitals;
  observations?: string;
}

export interface SuccessResult {
  ok: true;
  data: NormalizedTriage;
  flags: CdstFlag[];
  disclaimer: string;
}


export interface ErrorResult {
  ok: false;
  errorCode: string;
  message: string;
}

export type CdstResult = SuccessResult | ErrorResult;