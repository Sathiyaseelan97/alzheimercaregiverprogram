const SafetyAlerts = () => {
  return (
    <div className="w-[100vw] min-h-screen px-4 py-6 sm:px-6 lg:px-10 bg-stone-100">
      {/* Page Title */}
      <h2 className="mb-6 text-xl font-semibold text-blue-600 sm:text-2xl lg:text-3xl">
        Safety Alerts
      </h2>

      <p className="max-w-3xl mb-8 text-stone-700">
        Real-time alerts to help caregivers respond quickly and ensure patient
        safety.
      </p>

      {/* Alerts Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {/* Alert Card */}
        <div className="p-5 border-l-4 border-blue-600 shadow-sm rounded-xl bg-stone-200">
          <h3 className="text-lg font-semibold text-blue-600">
            ⚠ Patient Exited Safe Zone
          </h3>
          <p className="mt-2 text-stone-700">
            Last seen near <span className="font-medium">Elm Street</span>
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Alert triggered 5 minutes ago
          </p>

          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 text-sm font-medium bg-blue-600 rounded-lg text-stone-100 hover:bg-blue-700">
              Call Now
            </button>
            <button className="px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-stone-100 hover:bg-emerald-700">
              View Location
            </button>
          </div>
        </div>

        {/* Alert Card */}
        <div className="p-5 border-l-4 border-blue-600 shadow-sm rounded-xl bg-stone-200">
          <h3 className="text-lg font-semibold text-blue-600">
            🚪 Door Opened Unexpectedly
          </h3>
          <p className="mt-2 text-stone-700">
            Front door opened outside scheduled hours
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Alert triggered 12 minutes ago
          </p>

          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 text-sm font-medium bg-blue-600 rounded-lg text-stone-100 hover:bg-blue-700">
              Call Caregiver
            </button>
            <button className="px-4 py-2 text-sm font-medium rounded-lg bg-amber-600 text-stone-100 hover:bg-amber-700">
              Acknowledge
            </button>
          </div>
        </div>

        {/* Alert Card */}
        <div className="p-5 border-l-4 border-blue-600 shadow-sm rounded-xl bg-stone-200">
          <h3 className="text-lg font-semibold text-blue-600">
            ❤️ Missed Medication Alert
          </h3>
          <p className="mt-2 text-stone-700">Morning medication not taken</p>
          <p className="mt-1 text-sm text-stone-600">
            Alert triggered 30 minutes ago
          </p>

          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 text-sm font-medium bg-blue-600 rounded-lg text-stone-100 hover:bg-blue-700">
              Remind Now
            </button>
            <button className="px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-stone-100 hover:bg-emerald-700">
              Mark Resolved
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyAlerts;
