import React from "react";

const InternshipCard = () => {
  return (
    <div className="bg-white shadow-md rounded-lg w-80 overflow-hidden border rounded-xl shadow-md p-2 flex flex-col gap-2">
      {/* Header strip */}
      <div className="bg-gray-200 px-4 py-3 flex justify-between items-center">
        <div>
          <h2 className="text-base font-semibold">Social Media Intern</h2>
          <p className="text-gray-600 text-sm">Data Analytics</p>
        </div>

        {/* Badge with pink background for Remote */}
        <span className="bg-pink-200 text-pink-700 text-xs px-3 py-1 rounded-full">
          Remote
        </span>
      </div>

      {/* Body */}
      <div className="px-4 py-3">
        <div className="flex gap-4 text-sm text-gray-950 mb-3">
          <span>📍 Lucknow</span> 
          <span>⏳ 4 Months</span>
          <span>💰 ₹20,000/month</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-md">
            Canva
          </span>
          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-md">
            Engagement
          </span>
          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-md">
            Reels/Shorts
          </span>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">1 Month ago</span>
          <button className="bg-orange-500 text-white text-sm px-4 py-2 rounded-full hover:bg-orange-600">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default InternshipCard;
