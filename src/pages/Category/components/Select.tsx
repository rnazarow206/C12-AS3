import { useState } from "react";

type SelectProps = {
  data: string[];
}

function Select({data}:SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(data[0]);

  return (
    <div className="relative w-40 font-sans">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-3 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 transition-all"
      >
        <span className="text-gray-700 text-xs">{selected}</span>
        <svg
          className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white border border-gray-100 rounded-lg shadow-xl overflow-hidden">
          <div className="max-h-60 overflow-y-auto custom-scrollbar py-2">
            {data.map((value, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelected(value);
                  setIsOpen(false);
                }}
                className={`px-5 py-3 text-xs cursor-pointer transition-colors ${
                  selected === value 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Select