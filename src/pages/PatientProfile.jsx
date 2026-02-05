import Section from "../components/Section";
import { patientData } from "../data/patientData";

const PatientProfile = () => {
  const {
    patientName,
    age,
    gender,
    bloodGroup,
    stage,
    allergies,
    medications,
    medicalHistory,
    preferredRoutine,
    caregiverName,
    doctorName,
    hospital,
    emergencyContact,
  } = patientData;

  return (
    <div className="w-[100vw] min-h-screen px-4 py-6 bg-slate-100 sm:px-6 lg:px-10 text-slate-800">
      <h2 className="mb-6 text-xl font-semibold sm:text-2xl lg:text-3xl">
        Patient Profile
      </h2>

      <div className="p-5 space-y-6 shadow-sm bg-slate-200 rounded-xl sm:p-6">
        {/* Basic Info */}
        <Section title="Basic Information">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <p>
              <span className="font-medium">Name:</span> {patientName}
            </p>
            <p>
              <span className="font-medium">Age:</span> {age}
            </p>
            <p>
              <span className="font-medium">Gender:</span> {gender}
            </p>
            <p>
              <span className="font-medium">Blood Group:</span> {bloodGroup}
            </p>
          </div>
        </Section>

        {/* Medical Condition */}
        <Section title="Medical Condition">
          <p>
            <span className="font-medium">Stage:</span> {stage}
          </p>
          <p>
            <span className="font-medium">Allergies:</span> {allergies}
          </p>
        </Section>

        {/* Medications */}
        <Section title="Medications" defaultOpen={false}>
          <ul className="space-y-1 list-disc list-inside">
            {medications.map((med, index) => (
              <li key={index}>{med}</li>
            ))}
          </ul>
        </Section>

        {/* Medical History */}
        <Section title="Medical History" defaultOpen={false}>
          <ul className="space-y-1 list-disc list-inside">
            {medicalHistory.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </Section>

        {/* Preferences */}
        <Section title="Patient Preferences">
          <p>{preferredRoutine}</p>
        </Section>

        {/* Care & Emergency */}
        <Section title="Care & Emergency">
          <p>
            <span className="font-medium">Caregiver:</span> {caregiverName}
          </p>
          <p>
            <span className="font-medium">Doctor:</span> {doctorName}
          </p>
          <p>
            <span className="font-medium">Hospital:</span> {hospital}
          </p>
          <p className="mt-1 font-semibold text-red-600">
            Emergency Contact: {emergencyContact}
          </p>
        </Section>
      </div>
    </div>
  );
};

export default PatientProfile;
