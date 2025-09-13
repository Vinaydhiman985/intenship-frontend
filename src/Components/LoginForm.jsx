import React from "react";
function LoginForm({ onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-40 z-50">
      <div className="rounded-xl bg-white shadow-lg p-6 w-96 relative">
        <button
          className="absolute top-2 right-3 text-2xl text-gray-400 hover:text-black"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-center text-xl font-semibold mb-4">LOGIN</h2>
        <label className="block mb-3">
          <span className="block text-gray-700 mb-1">Enter Username/Mobile/CIN</span>
          <input
            className="w-full rounded-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2"
            type="text"
            placeholder="Username/Mobile/CIN"
          />
        </label>
        <label className="block mb-2">
          <span className="block text-gray-700 mb-1">Enter Password</span>
          <div className="flex items-center bg-white rounded-full border border-gray-300 px-4 py-2">
            <input
              className="bg-transparent flex-1 outline-none"
              type="password"
              placeholder="Ex- abcd@123"
            />
            <span className="ml-2 cursor-pointer">
              {/* Add eye icon here if desired */}
            </span>
          </div>
        </label>
        <div className="mb-4 text-right">
          <a href="#" className="text-xs underline text-gray-500">
            Forgot/Reset Password
          </a>
        </div>
        <div className="mb-4 text-left">
          <a href="#" className="text-xl underline text-blue-500">
           Register?
          </a>
        </div>
        <button
          className="w-full bg-black text-white py-2 rounded-full font-semibold"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
export default LoginForm;