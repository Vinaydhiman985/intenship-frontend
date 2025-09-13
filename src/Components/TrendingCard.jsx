import React from "react";

function TrendingCard({
  role = "Frontend Intern",
  company = "ABC Corp",
  location = "Delhi",
  duration = "3 Months",
  stipend = 10000,
  tags = ["React", "UI/UX"],
  remote = true,
}) {
  return (
    <div className="bg-white w-[350px] border rounded-xl shadow-md p-6 flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">{role}</h2>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            remote
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {remote ? "Remote" : "On-site"}
        </span>
      </div>
      <div className="text-sm text-gray-600">{company}</div>
      <ul className="text-xs text-gray-500 flex flex-col gap-1">
        <li>
          <span>📍</span> {location}
        </li>
        <li>
          <span>⏰</span> {duration}
        </li>
        <li>
          <span>💸</span> ₹{stipend}/month
        </li>
      </ul>
      <div className="flex gap-2 mt-1">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
      <button className="mt-3 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded">
        Apply Now
      </button>
    </div>
  );
}

export default TrendingCard;