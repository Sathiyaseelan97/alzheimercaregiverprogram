const CalendarWidget = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const monthName = today.toLocaleString("default", { month: "long" });

  return (
    <div className="p-6 shadow-sm rounded-xl bg-indigo-50">
      <h3 className="mb-4 text-lg font-semibold text-indigo-700">
        {monthName} {year}
      </h3>

      {/* Weekdays */}
      <div className="grid grid-cols-7 mb-2 text-xs text-indigo-500">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="text-center">
            {d}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-2 text-sm">
        {Array(firstDay)
          .fill(null)
          .map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

        {days.map((day) => {
          const isToday = day === today.getDate();

          return (
            <div
              key={day}
              className={`flex items-center justify-center h-9 rounded-lg
                ${
                  isToday
                    ? "bg-indigo-600 text-white font-semibold"
                    : "bg-indigo-100 text-indigo-700"
                }`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarWidget;
