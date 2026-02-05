const CarePlanner = () => {
  return (
    <div className="w-[100vw] min-h-screen px-4 py-6 sm:px-6 lg:px-10 bg-stone-100">
      {/* Page Title */}
      <h2 className="mb-6 text-xl font-semibold text-teal-700 sm:text-2xl lg:text-3xl">
        Care Planner
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {/* Daily Schedule */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-4 text-lg font-semibold text-teal-700">
            Daily Schedule
          </h3>

          <ul className="space-y-3 text-stone-700">
            <li>🕗 08:00 AM – Morning Medication</li>
            <li>🍳 09:00 AM – Breakfast</li>
            <li>🍱 12:00 PM – Lunch & Hydration</li>
            <li>🚶 06:00 PM – Evening Walk</li>
            <li>💊 08:30 PM – Night Medication</li>
          </ul>
        </div>

        {/* Medication Plan */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-4 text-lg font-semibold text-teal-700">
            Medication Plan
          </h3>

          <div className="space-y-2 text-sm text-stone-700 sm:text-base">
            <p>
              <span className="font-medium text-emerald-700">Donepezil:</span>{" "}
              5mg – Morning
            </p>
            <p>
              <span className="font-medium text-emerald-700">Memantine:</span>{" "}
              10mg – Evening
            </p>
            <p>
              <span className="font-medium text-emerald-700">Vitamin D:</span>{" "}
              Once daily
            </p>
          </div>
        </div>

        {/* Meal Plan */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl">
          <h3 className="mb-4 text-lg font-semibold text-teal-700">
            Meal Plan
          </h3>

          <ul className="space-y-1 list-disc list-inside text-stone-700">
            <li>Breakfast: Soft foods, fruits</li>
            <li>Lunch: Rice, vegetables, dal</li>
            <li>Evening Snack: Tea & biscuits</li>
            <li>Dinner: Light meals before 8 PM</li>
          </ul>
        </div>

        {/* Care Notes */}
        <div className="p-5 shadow-sm bg-stone-200 rounded-xl md:col-span-2 xl:col-span-1">
          <h3 className="mb-4 text-lg font-semibold text-teal-700">
            Care Notes
          </h3>

          <ul className="space-y-2 text-stone-700">
            <li>• Ensure patient stays hydrated</li>
            <li>• Avoid loud noises in the evening</li>
            <li>• Keep familiar objects nearby</li>
            <li>• Monitor mood changes</li>
          </ul>
        </div>

        {/* Emergency Reminder */}
        <div className="p-5 shadow-sm bg-emerald-100 rounded-xl md:col-span-2 xl:col-span-2">
          <h3 className="mb-3 text-lg font-semibold text-emerald-700">
            Emergency Reminder
          </h3>

          <p className="text-stone-700">
            Keep emergency contacts visible and ensure the patient carries ID
            when stepping outside.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CarePlanner;
