import { z } from "zod";
import { 
  NormalizedTriage, 
  ErrorResult, 
  Vitals 
} from "./types";

// Zod Schemas
const VitalsSchema = z.object({
  temperatureC: z.number().min(30).max(45),
  systolicBp: z.number().min(60).max(260),
  diastolicBp: z.number().min(30).max(180),
  heartRate: z.number().min(20).max(250),
  respiratoryRate: z.number().min(5).max(80),
  oxygenSaturation: z.number().min(50).max(100),
}) satisfies z.ZodType<Vitals>;

const TriageSchema = z.object({
  encounterId: z.string().min(1, "encounterId is required"),
  patientId: z.string().min(1, "patientId is required"),
  department: z.string().min(1, "department is required"),
  chiefComplaint: z.string().min(1, "chiefComplaint is required"),
  symptoms: z.array(z.string().min(1)).default([]),
  vitals: VitalsSchema,
  observations: z.string().optional(),
}).strict(); // Reject unknown fields

// Main validation function 
export function validateTriageInput(
  input: unknown
): { ok: true; data: NormalizedTriage } | ErrorResult {

  const result = TriageSchema.safeParse(input);

  if (!result.success) {
    const firstError = result.error.issues[0];

    let errorCode = "INVALID_INPUT";

    const field = String(firstError.path[0] || "");

    if (field === "encounterId") errorCode = "INVALID_ENCOUNTER_ID";
    else if (field === "patientId") errorCode = "INVALID_PATIENT_ID";
    else if (field === "department") errorCode = "INVALID_DEPARTMENT";
    else if (field === "chiefComplaint") errorCode = "INVALID_CHIEF_COMPLAINT";
    else if (field === "symptoms") errorCode = "INVALID_SYMPTOMS";
    else if (field === "vitals") errorCode = "INVALID_VITALS";

    return {
      ok: false,
      errorCode,
      message: firstError.message,
    };
  }

  return {
    ok: true,
    data: result.data as NormalizedTriage,
  };
}