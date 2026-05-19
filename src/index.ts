import { evaluateTriageForCdst } from "./evaluateTriageForCdst";

// Sample payload for testing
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

// const payload = null;

// const payload = {
//   encounterId: "",
// };

// const payload = {
//   encounterId: "enc_001",
//   patientId: "pat_001",
//   department: "emergency",
//   chiefComplaint: "Fever",
//   symptoms: "fever",
//   vitals: {
//     temperatureC: 37,
//     systolicBp: 120,
//     diastolicBp: 80,
//     heartRate: 90,
//     respiratoryRate: 20,
//     oxygenSaturation: 98,
//   },
// };


// const payload = {
//   encounterId: "enc_002",
//   patientId: "pat_002",
//   department: "general",
//   chiefComplaint: "Mild headache",
//   symptoms: ["headache"],
//   vitals: {
//     temperatureC: 36.8,
//     systolicBp: 120,
//     diastolicBp: 80,
//     heartRate: 75,
//     respiratoryRate: 16,
//     oxygenSaturation: 98,
//   },
// };




const result = evaluateTriageForCdst(payload);

console.log(JSON.stringify(result, null, 2));