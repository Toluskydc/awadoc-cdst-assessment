// jest tests for evaluateTriageForCdst function
import { evaluateTriageForCdst } from "../src/evaluateTriageForCdst";

describe("evaluateTriageForCdst", () => {
    test("should return flags for high-risk patient", () => {
        const payload = {
            encounterId: "enc_001",
            patientId: "pat_123",
            department: "emergency",
            chiefComplaint: "Chest pain and shortness of breath",
            symptoms: ["chest pain", "shortness of breath"],
            vitals: {
                temperatureC: 39.1,
                systolicBp: 182,
                diastolicBp: 122,
                heartRate: 118,
                respiratoryRate: 28,
                oxygenSaturation: 91,
            },
            observations: "Patient appears distressed",
        };

        const result = evaluateTriageForCdst(payload);

        expect(result.ok).toBe(true);

        if (result.ok) {
            expect(result.flags.length).toBe(4);

            expect(result.flags.map((flag) => flag.code)).toContain(
                "HIGH_FEVER",
            );

            expect(result.flags.map((flag) => flag.code)).toContain(
                "SEVERE_HYPERTENSION",
            );

            expect(result.flags.map((flag) => flag.code)).toContain(
                "LOW_OXYGEN_SATURATION",
            );

            expect(result.flags.map((flag) => flag.code)).toContain(
                "EMERGENCY_RED_FLAG_SYMPTOM",
            );
        }
    });

    test("should return error for null input", () => {
        const result = evaluateTriageForCdst(null);

        expect(result.ok).toBe(false);

        if (!result.ok) {
            expect(result.errorCode).toBe("INVALID_INPUT");
        }
    });

    test("should return error for invalid symptoms", () => {
        const payload = {
            encounterId: "enc_001",
            patientId: "pat_123",
            department: "emergency",
            chiefComplaint: "Fever",
            symptoms: "fever",
            vitals: {
                temperatureC: 37,
                systolicBp: 120,
                diastolicBp: 80,
                heartRate: 70,
                respiratoryRate: 18,
                oxygenSaturation: 98,
            },
        };

        const result = evaluateTriageForCdst(payload);

        expect(result.ok).toBe(false);

        if (!result.ok) {
            expect(result.errorCode).toBe("INVALID_SYMPTOMS");
        }
    });

    test("should return error for out-of-range vitals", () => {
        const payload = {
            encounterId: "enc_001",
            patientId: "pat_123",
            department: "emergency",
            chiefComplaint: "Fever",
            symptoms: ["fever"],
            vitals: {
                temperatureC: 60,
                systolicBp: 120,
                diastolicBp: 80,
                heartRate: 70,
                respiratoryRate: 18,
                oxygenSaturation: 98,
            },
        };

        const result = evaluateTriageForCdst(payload);

        expect(result.ok).toBe(false);

        if (!result.ok) {
            expect(result.errorCode).toBe("INVALID_VITALS");
        }
    });

    test("should return no flags for stable patient", () => {
        const payload = {
            encounterId: "enc_002",
            patientId: "pat_456",
            department: "general",
            chiefComplaint: "Headache",
            symptoms: ["headache"],
            vitals: {
                temperatureC: 36.8,
                systolicBp: 120,
                diastolicBp: 80,
                heartRate: 72,
                respiratoryRate: 16,
                oxygenSaturation: 98,
            },
        };

        const result = evaluateTriageForCdst(payload);

        expect(result.ok).toBe(true);

        if (result.ok) {
            expect(result.flags.length).toBe(0);
        }
    });
    test("should catch flags exactly at the threshold boundaries", () => {
        const payload = {
            encounterId: "enc_003",
            patientId: "pat_789",
            department: "emergency",
            chiefComplaint: "Checkup",
            symptoms: [],
            vitals: {
                temperatureC: 39.0, // Exactly 39 should trigger HIGH_FEVER
                systolicBp: 180, // Exactly 180 should trigger SEVERE_HYPERTENSION
                diastolicBp: 120, // Exactly 120 should trigger SEVERE_HYPERTENSION
                heartRate: 80,
                respiratoryRate: 18,
                oxygenSaturation: 92, // Exactly 92 should NOT trigger LOW_OXYGEN_SATURATION (< 92 required)
            },
        };

        const result = evaluateTriageForCdst(payload);
        expect(result.ok).toBe(true);

        if (result.ok) {
            const codes = result.flags.map((f) => f.code);
            expect(codes).toContain("HIGH_FEVER");
            expect(codes).toContain("SEVERE_HYPERTENSION");
            expect(codes).not.toContain("LOW_OXYGEN_SATURATION");
        }
    });
    test("should succeed when optional fields are missing entirely", () => {
        const payload = {
            encounterId: "enc_004",
            patientId: "pat_000",
            department: "pediatrics",
            chiefComplaint: "Routine",
            // symptoms and observations are completely omitted
            vitals: {
                temperatureC: 36.5,
                systolicBp: 110,
                diastolicBp: 70,
                heartRate: 75,
                respiratoryRate: 16,
                oxygenSaturation: 99,
            },
        };

        const result = evaluateTriageForCdst(payload);
        expect(result.ok).toBe(true);

        if (result.ok) {
            expect(result.data.symptoms).toEqual([]); // Confirms Zod default fallback works
            expect(result.data.observations).toBeUndefined();
        }
    });
    test("should fail validation if unexpected fields are injected", () => {
        const payload = {
            encounterId: "enc_005",
            patientId: "pat_111",
            department: "icu",
            chiefComplaint: "Trauma",
            symptoms: [],
            vitals: {
                temperatureC: 36.5,
                systolicBp: 120,
                diastolicBp: 80,
                heartRate: 70,
                respiratoryRate: 18,
                oxygenSaturation: 98,
            },
            isAdmin: true, // This field is forbidden by .strict()
        };

        const result = evaluateTriageForCdst(payload);
        expect(result.ok).toBe(false);
        if (!result.ok) {
            expect(result.errorCode).toBe("INVALID_INPUT");
        }
    });
});
