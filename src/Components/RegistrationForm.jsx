import React from "react";
function RegistrationForm({ onClose, onSuccess }) {
  // Simulate registration success
  const handleVerify = (e) => {
    e.preventDefault();
    if (onSuccess) onSuccess();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-40 z-50">
      <div className="rounded-xl bg-white shadow-lg p-6 w-96 relative">
        <button
          className="absolute top-2 right-3 text-2xl text-gray-400 hover:text-black"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-center text-xl font-semibold mb-4">REGISTRATION</h2>
        <form onSubmit={handleVerify}>
          <label className="block mb-3">
            <span className="block text-gray-700 mb-1">Mobile Number</span>
            <input
              className="w-full rounded-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2"
              type="text"
              placeholder="Enter 10 digits mobile number"
              maxLength={10}
              required
            />
          </label>
          <div className="flex items-center mb-4">
            <input
              className="flex-1 rounded-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2"
              type="text"
              placeholder="O.T.P"
              required
            />
            <button type="button" className="ml-2 px-4 py-2 rounded-full bg-blue-500 text-white font-semibold">
              Send O.T.P
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-full font-semibold"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
}
export default RegistrationForm;