import Toggle from "./Toggle";

export default function PlatformSettings() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold mb-4">Platform Settings</h3>
      <p className="text-xs text-gray-400 mb-4">ACCOUNT</p>

      <div className="space-y-4">
        <Setting label="Email me when someone follows me" />
        <Setting label="Email me when someone answers on my post" />
        <Setting label="Email me when someone mentions me" />
      </div>
    </div>
  );
}

function Setting({ label }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600">{label}</span>
      <Toggle enabled={true} setEnabled={() => {}} />
    </div>
  );
}
