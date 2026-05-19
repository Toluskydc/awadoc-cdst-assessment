import { CdstFlag, NormalizedTriage } from "./types";

export function generateCdstFlags(
  triage: NormalizedTriage
): CdstFlag[] {
  // initialize an emmpty array(list)
  const flags: CdstFlag[] = [];
  // check vitals (fever, blood pressure, oxygen saturation)
  if (triage.vitals.temperatureC >= 39) {
    flags.push({
      code: "HIGH_FEVER",
      severity: "warning",
      message: "Patient has a high fever",
      evidence: `Temperature is ${triage.vitals.temperatureC}°C`,
    });
  }

  if (
    triage.vitals.systolicBp >= 180 ||
    triage.vitals.diastolicBp >= 120
  ) {
    flags.push({
      code: "SEVERE_HYPERTENSION",
      severity: "critical",
      message: "Patient has severely elevated blood pressure",
      evidence: `BP is ${triage.vitals.systolicBp}/${triage.vitals.diastolicBp}`,
    });
  }

  if (triage.vitals.oxygenSaturation < 92) {
    flags.push({
      code: "LOW_OXYGEN_SATURATION",
      severity: "critical",
      message: "Patient has low oxygen saturation",
      evidence: `Oxygen saturation is ${triage.vitals.oxygenSaturation}%`,
    });
  }
  // check text symptoms safely by normalizing to lowercase
  const symptoms = triage.symptoms.map((symptom) =>
    symptom.toLowerCase()
  );
  // look for red flags
  const hasEmergencySymptom =
    symptoms.includes("chest pain") ||
    symptoms.includes("severe shortness of breath");

  // check for emergency red flag symptoms
  if (hasEmergencySymptom) {
    flags.push({
      code: "EMERGENCY_RED_FLAG_SYMPTOM",
      severity: "critical",
      message: "Patient has emergency red flag symptoms",
      evidence: `Symptoms include: ${triage.symptoms.join(", ")}`,
    });
  }
  // return results
  return flags;
}