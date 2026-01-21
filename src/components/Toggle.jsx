export default function Toggle({ enabled, setEnabled }) {
  return (
    <button
      onClick={() => setEnabled(!enabled)}
      className={`w-12 h-6 rounded-full p-1 ${
        enabled ? "bg-teal-500" : "bg-gray-300"
      }`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full transform transition ${
          enabled ? "translate-x-6" : ""
        }`}
      />
    </button>
  );
}
