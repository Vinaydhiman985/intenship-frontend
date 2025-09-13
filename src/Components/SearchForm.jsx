import React from "react";
import { FaGraduationCap } from "react-icons/fa6";
import { HiOutlineWrench } from "react-icons/hi2";
import { SlCalender } from "react-icons/sl";
import { MdDiversity3 } from "react-icons/md";
const SearchForm = () => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 w-11/12 md:w-3/4 mx-auto -mt-10">
      {/* Input Fields */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: <FaGraduationCap />, placeholder: "Education: 10th/Diploma/UG/PG" },
    { icon: <HiOutlineWrench />, placeholder: "Skills: Python, MS Office, etc." },
    { icon: <SlCalender />, placeholder: "Sector Interested" },
    { icon: <MdDiversity3 />, placeholder: "Experience" },
        ].map((placeholder, idx) => (
          <input
            key={idx}
            type="text"
            placeholder={placeholder}
            className="border rounded-lg p-2 w-full"
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center mt-6 space-x-4">
        <button className="flex items-center bg-blue-600 text-white px-6 py-2 rounded-lg gap-2">
          <span>Search Internship</span>
          <img
            src="https://images.vexels.com/media/users/3/195032/isolated/preview/5c8f453f712deaccf64d803b6578abd6-magnifying-glass-flat-icon-school.png"
            alt="search"
            className="h-5 w-5 object-cover"
          />
        </button>

        <button className="bg-orange-500 text-white px-6 py-2 rounded-lg">
          Get Recommendations
        </button>
      </div>
    </div>
  );
};

export default SearchForm;
