import { useNavigate } from "react-router-dom";
import { caregiverData } from "../data/homeData";
import CalendarWidget from "../components/CalendarWidget";
import { professionals, selfCareTips } from "../data/professinalData";

const Home = () => {
  const navigate = useNavigate();
  const {
    caregiverName,
    patientSummary,
    todayTasks,
    upcomingAppointments,
    wellbeingTips,
    quickActions,
  } = caregiverData;

  return (
    <div className="w-[100vw] min-h-screen px-4 py-6 sm:px-6 lg:px-10 bg-slate-100 text-slate-700">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-indigo-600 sm:text-3xl">
          Welcome back, {caregiverName}
        </h2>
        <p className="mt-1 text-sm sm:text-base text-slate-600">
          Overview of today’s care activities
        </p>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Patient", value: patientSummary.name },
          { label: "Age", value: patientSummary.age },
          { label: "Condition", value: patientSummary.stage },
          { label: "Last Checkup", value: patientSummary.lastCheckup },
        ].map((item, i) => (
          <div key={i} className="p-5 shadow-sm rounded-xl bg-indigo-50">
            <p className="text-xs tracking-wide text-indigo-500 uppercase">
              {item.label}
            </p>
            <p className="mt-2 text-lg font-semibold text-indigo-700">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tasks & Appointments */}
      <div className="grid grid-cols-1 gap-6 mb-8 lg:grid-cols-4">
        {/* Tasks */}
        <div className="p-5 shadow-sm lg:col-span-2 rounded-xl bg-sky-50">
          <h3 className="mb-4 text-lg font-semibold text-sky-700">
            Today’s Care Tasks
          </h3>

          <div className="space-y-3">
            {todayTasks.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between px-4 py-3 rounded-lg bg-sky-100"
              >
                <span className="text-sm text-sky-600">{t.time}</span>
                <span className="text-sm font-medium text-sky-800">
                  {t.task}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Appointments */}
        <div className="p-5 shadow-sm rounded-xl bg-teal-50">
          <h3 className="mb-4 text-lg font-semibold text-teal-700">
            Appointments
          </h3>

          <div className="space-y-3">
            {upcomingAppointments.map((a) => (
              <div key={a.id} className="px-4 py-3 bg-teal-100 rounded-lg">
                <p className="text-xs text-teal-600">{a.date}</p>
                <p className="font-medium text-teal-800">{a.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <CalendarWidget />
      </div>
      {/* Professionals Support */}
      <div className="p-6 mb-8 shadow-sm rounded-xl bg-indigo-50">
        <h3 className="mb-1 text-lg font-semibold text-indigo-700">
          Talk with Professionals
        </h3>
        <p className="mb-5 text-sm text-indigo-600">
          Get expert guidance and emotional support anytime
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {professionals.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-4 p-4 bg-indigo-100 rounded-xl"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="object-cover rounded-full w-14 h-14"
              />

              <div className="flex-1">
                <p className="font-semibold text-indigo-800">{doc.name}</p>
                <p className="text-sm text-indigo-600">{doc.role}</p>
                <p className="text-xs text-indigo-500">
                  {doc.experience} experience
                </p>
              </div>

              <button className="px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                Chat
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Wellbeing Section */}
      <div className="p-6 mb-8 shadow-sm rounded-xl bg-emerald-50">
        <h3 className="mb-3 text-lg font-semibold text-emerald-700">
          Caregiver Well-being
        </h3>
        <ul className="space-y-2 text-sm text-emerald-800">
          {wellbeingTips.map((tip, i) => (
            <li key={i}>• {tip}</li>
          ))}
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="p-6 mb-8 shadow-sm rounded-xl bg-indigo-50">
        <h3 className="mb-4 text-lg font-semibold text-indigo-700">
          Quick Actions
        </h3>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {quickActions.map((a) => (
            <button
              key={a.id}
              onClick={() => navigate(a.path)}
              className="py-3 text-sm font-medium text-indigo-700 transition bg-indigo-100 rounded-lg hover:bg-indigo-600 hover:text-white"
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Emergency */}
      <button className="w-full py-4 text-lg font-semibold text-white transition shadow rounded-xl bg-rose-600 hover:bg-rose-700">
        🚨 Emergency SOS
      </button>
    </div>
  );
};

export default Home;
