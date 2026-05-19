# AwaDoc CDST Assessment

This project implements a small TypeScript module for validating hospital triage payloads and generating simplified Clinical Decision Support Tool (CDST) flags.

The implementation focuses on:
- TypeScript fundamentals
- Input validation
- Clean functional design
- Typed error handling
- Unit testing with Jest

---

## Features

- Validates incoming hospital triage payloads
- Returns typed validation errors without throwing exceptions
- Generates simplified CDST flags based on triage rules
- Includes unit tests using Jest

---

## Project Structure

```text
src/
  ├── types.ts                 # Type definitions & interfaces (Static types)
  ├── validators.ts            # Zod validation schema & runtime type-checking
  ├── flags.ts                 # Clinical business logic & rule evaluation engine
  ├── evaluateTriageForCdst.ts # Orchestrator function combining validation and business logic
  ├── index.ts                 # Main entry point to execute sample payloads
tests/
  └── evaluateTriageForCdst.test.ts # Jest unit tests covering success, error, and boundary tracks
```


---

## Installation

Install dependencies:

```bash
npm install
```

---

## Running the Project

To run the sample payload manually:

```bash
npx ts-node src/index.ts
```

---

## Running Tests

Run Jest tests:

```bash
npm test
```

---

## Example CDST Flags

The following simplified flags are supported:

- HIGH_FEVER
- SEVERE_HYPERTENSION
- LOW_OXYGEN_SATURATION
- EMERGENCY_RED_FLAG_SYMPTOM

---

## Assumptions Made

- Input is expected to be a JSON-like object.
- Validation errors return typed error responses instead of throwing exceptions.
- Strict validation (`.strict()`) is enabled on the schema to proactively block unauthorized mass-assignment payload injections.
- Symptoms are treated as case-insensitive during flag checks.
- The CDST rules are simplified fixtures for the assessment and not real clinical advice.
- Only the required triage fields defined in the assessment were implemented.
- No external APIs, databases, or frameworks were used.

---

## Disclaimer

Clinical decision support only. Not a diagnosis.