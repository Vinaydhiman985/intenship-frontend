import React from "react";


const HeroSection = () => {
  return (
     <section
      className="relative bg-cover bg-center h-[90vh] flex flex-col items-center justify-center text-center text-white">
      <img src ="https://www.shutterstock.com/image-photo/blurry-view-modern-office-space-600nw-2473153587.jpg "alt="Hero Background" className="absolute inset-0 w-full h-full object-cover" />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      <div className="relative z-10">
        <h1 className="text-4xl font-bold">
          Shape Your Future With <br />
          <span className="text-orange-500">PM Internship Portal</span>
        </h1>
        <p className="mt-3 text-lg">
          Learn from the best and explore opportunities
        </p>

        {/* Search Section */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-black max-w-4xl mx-auto">
          <input
            type="text"
            placeholder="Education: 10th/Diploma/UG/PG"
            className="p-2 border rounded-md w-full"
          />
          <input
            type="text"
            placeholder="Skills: Python, MS Office, etc"
            className="p-2 border rounded-md w-full"
          />
          <input
            type="text"
            placeholder="Sector Interested"
            className="p-2 border rounded-md w-full"
          />
          <input
            type="text"
            placeholder="Experience"
            className="p-2 border rounded-md w-full"
          />

          <div className="col-span-2 flex justify-center space-x-4 mt-4">
            <button className="px-6 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-800">
              Search Internship
            </button>
            <button className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600">
              Get Recommendations
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};


export default HeroSection;
