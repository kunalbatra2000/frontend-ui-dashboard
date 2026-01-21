import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-lg ${
    isActive ? "bg-teal-100 text-teal-600" : "text-gray-600"
  }`;

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 bg-white p-4">
      <h2 className="text-sm font-bold text-gray-500 mb-6">
        PURITY UI DASHBOARD
      </h2>

      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>Dashboard</NavLink>
        <span className="block px-4 py-3 text-gray-400">Tables</span>
        <span className="block px-4 py-3 text-gray-400">Billing</span>
        <span className="block px-4 py-3 text-gray-400">RTL</span>

        <p className="text-xs text-gray-400 mt-6 mb-2">ACCOUNT PAGES</p>
        <NavLink to="/profile" className={linkClass}>Profile</NavLink>
        <span className="block px-4 py-3 text-gray-400">Sign In</span>
        <span className="block px-4 py-3 text-gray-400">Sign Up</span>
      </nav>
    </aside>
  );
}
