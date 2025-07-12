// client/src/components/InputField.jsx
function InputField({ label, name, type, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
    </div>
  );
}

export default InputField;
