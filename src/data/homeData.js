export const caregiverData = {
  caregiverName: "Sathiyaseelan",

  patientSummary: {
    name: "Mr. Ramesh Kumar",
    age: 72,
    stage: "Moderate Alzheimer’s",
    lastCheckup: "12 Jan 2026",
  },

  todayTasks: [
    { id: 1, time: "09:00 AM", task: "Morning Medication" },
    { id: 2, time: "12:00 PM", task: "Lunch & Hydration" },
    { id: 3, time: "04:00 PM", task: "Doctor Visit" },
  ],

  upcomingAppointments: [
    {
      id: 1,
      date: "18 Jan",
      title: "Neurologist Visit",
    },
    {
      id: 2,
      date: "25 Jan",
      title: "Blood Test",
    },
  ],

  wellbeingTips: [
    "Take short breaks whenever possible",
    "Stay hydrated and eat regularly",
    "Ask for help when feeling overwhelmed",
  ],

  quickActions: [
    { id: 1, label: "Patient Profile", path: "/patient-profile" },
    { id: 2, label: "Care Planner", path: "/care-planner" },
    { id: 3, label: "Support Forum", path: "/support-forum" },
    { id: 4, label: "Safety Alerts", path: "/safety-alerts" },
    { id: 5, label: "Care Guide", path: "/alzheimers-guide" },
  ],
};
