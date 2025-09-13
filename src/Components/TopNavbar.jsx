import React, { useState, useRef, useEffect } from "react";

const LANGUAGES = [
  "Hindi",
  "English",
  "Urdu",
  "Marathi",
  "Bengali",
  "Tamil",
  "Telugu",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
  "Odia",
  "Assamese",
  "Maithili",
  "Santali",
  "Kashmiri",
  "Nepali",
  "Konkani",
  "Sindhi",
  "Dogri",
  "Manipuri",
  "Bodo",
  "Santhali"
];

const TopNavbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-blue-950 shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">
        {/* Left: Govt of India */}
        <div className="flex items-center space-x-2">
          <img
            src="https://media.istockphoto.com/id/1449312317/vector/circle-india-flag-vector.jpg?s=612x612&w=0&k=20&c=4syGgPy2AEv1_OHfqaqiLMIn0R_rJwdwc0_zNHtwnt4="
            alt="Govt of India"
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="font-semibold text-white text-sm">
            भारत सरकार / Government Of India
          </span>
        </div>

        {/* Center Menu */}
        <div className="hidden md:flex space-x-6 text-white font-medium text-sm elements-gap-4">
          <a href="#" className="hover:text-orange-600">Home</a>
          <a href="#" className="hover:text-orange-600">About</a>
          <a href="#" className="hover:text-orange-600">Events</a>
          <a href="#" className="hover:text-orange-600">Feedback</a>
        </div>

        {/* Right: Language Switch */}
        <div className="relative" ref={dropdownRef}>
          <button
            className="focus:outline-none"
            onClick={() => setShowDropdown((v) => !v)}
            aria-label="Select Language"
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQadidhcrDRq9goW5I0-lqPwkAH_cB0E8H04Q&s"
              alt="Language"
              className="h-8 w-8 rounded-full object-cover border-2 border-white hover:border-orange-500 transition"
            />
          </button>
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
              <ul>
                {LANGUAGES.map((lang) => (
                  <li
                    key={lang}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer text-gray-800"
                    onClick={() => {
                      setShowDropdown(false);
                      // You can handle language change here
                    }}
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;