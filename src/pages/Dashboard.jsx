import { useState } from "react";
import StatCard from "../components/Card";
import Tabs from "../components/Tabs";
import { stats } from "../data/dashboardData";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projectsData";


export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <main className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s) => (
          <StatCard key={s.id} {...s} />
        ))}
      </div>

      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="bg-white rounded-xl shadow p-6">
        {activeTab === "Overview" && (
          <p>Overview content goes here.</p>
        )}
        {activeTab === "Teams" && (
          <p>Teams content goes here.</p>
        )}
        {activeTab === "Projects" && (
          <button
            onClick={() => alert("Create New Project")}
            className="bg-teal-500 text-white px-4 py-2 rounded-lg"
          >
            Create New Project
          </button>
        )}
      </div>
      {/* PROJECTS SECTION */}
<div className="bg-white rounded-xl shadow p-6">
  <h2 className="text-lg font-semibold mb-1">Projects</h2>
  <p className="text-sm text-gray-400 mb-6">
    Architects design houses
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {projects.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ))}
  </div>
</div>

    </main>
  );
}
