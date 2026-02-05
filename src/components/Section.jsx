import { useState } from "react";

const Section = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="pb-4 border-b border-white">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left bg-transparent group"
      >
        <h3 className="text-base font-semibold text-blue-600 transition sm:text-lg group-hover:text-blue-800">
          {title}
        </h3>

        <span className="text-xl font-medium text-blue-600 transition group-hover:text-blue-700">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="mt-3 text-sm leading-relaxed sm:text-base text-stone-700">
          {children}
        </div>
      )}
    </div>
  );
};

export default Section;
