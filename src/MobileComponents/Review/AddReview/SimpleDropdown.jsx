import { useState } from "react";

const SimpleDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("روز");

  const options = ["روز", "هفته", "ماه"];

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div className="relative w-20 text-text-primary">
      {isOpen && (
        <ul className="absolute bottom-full bg-card-bg mb-1 w-full rounded-xl shadow-lg z-10">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 hover:bg-accent-blue-dark hover:text-text-primary cursor-pointer"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
      <button
        onClick={toggleDropdown}
        className="w-full bg-background-card text-text-primary py-2 px-4 rounded-xl shadow-md text-right"
      >
        {selected}
      </button>
    </div>
  );
};

export default SimpleDropdown;
