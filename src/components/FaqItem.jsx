import { useState } from "react";

const FaqItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="pb-4 border-b border-stone-300">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left bg-transparent"
      >
        <h4 className="text-base font-semibold text-blue-700 sm:text-lg">
          {question}
        </h4>
        <span className="text-xl text-blue-500">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <p className="mt-3 text-sm leading-relaxed sm:text-base text-stone-700">
          {answer}
        </p>
      )}
    </div>
  );
};

export default FaqItem;
