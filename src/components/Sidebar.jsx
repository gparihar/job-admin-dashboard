import { NavLink } from "react-router-dom";
import {
  Squares2X2Icon,
  BriefcaseIcon,
  BookmarkIcon,
  Cog6ToothIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const menu = [
  { name: "Dashboard", path: "/", icon: Squares2X2Icon },
  { name: "Jobs", path: "/jobs", icon: BriefcaseIcon },
  { name: "Saved", path: "/saved", icon: BookmarkIcon },
  { name: "Settings", path: "/settings", icon: Cog6ToothIcon },
];

const Sidebar = ({ open, onClose }) => {
  return (
    <>
      {/* Overlay (mobile) */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-60 bg-slate-950 border-r border-slate-800 flex flex-col z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 text-white">
          <span className="text-2xl font-bold">JobAdmin</span>
          <button onClick={onClose} className="md:hidden">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-3 space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
                  ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="px-6 py-4 text-xs text-slate-500 border-t border-slate-800">
          © 2026 JobAdmin
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
