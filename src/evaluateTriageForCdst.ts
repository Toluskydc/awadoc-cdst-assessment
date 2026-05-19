// controller of the entire modeule
import { CdstResult } from "./types";
import { validateTriageInput } from "./validators";
import { generateCdstFlags } from "./flags";


const DISCLAIMER =
  "Clinical decision support only. Not a diagnosis.";

export function evaluateTriageForCdst(
  input: unknown
): CdstResult {
  // runs the zod validation
  const validationResult = validateTriageInput(input);
  // handle validation failure immediately 
  if (!validationResult.ok) {
    return validationResult;
  }
  // run business logic on validated data
  const flags = generateCdstFlags(validationResult.data);
  // return the final output
  return {
    ok: true,
    data: validationResult.data,
    flags,
    disclaimer: DISCLAIMER,
  };
}