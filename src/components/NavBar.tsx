import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/tasks", label: "Tasks" },
  { to: "/rewards", label: "Rewards" },
  { to: "/collectables", label: "Collectables" },
  { to: "/receptacles", label: "Receptacles" },
  { to: "/treasures", label: "Treasures" },
];

export function NavBar() {
  return (
    <nav className="flex gap-1 border-b border-slate-800 bg-slate-900 px-4 py-3">
      {LINKS.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) =>
            `rounded px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
