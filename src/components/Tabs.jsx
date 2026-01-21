export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = ["Overview", "Teams", "Projects"];

  return (
    <div className="flex gap-6 border-b">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`pb-2 ${
            activeTab === tab
              ? "border-b-2 border-teal-500 text-teal-500"
              : "text-gray-400"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
