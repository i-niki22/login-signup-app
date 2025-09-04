import React from "react";

function InputField({ label, type, value, onChange, error }) {
  return (
    <div className="mb-4 input-field">
      <label className="block text-gray-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
      />
      {error && <p className="text-red-500 text-sm error-text">{error}</p>}
    </div>
  );
}

export default InputField;
