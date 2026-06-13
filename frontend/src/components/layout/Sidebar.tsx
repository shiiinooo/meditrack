import { NavLink } from "react-router-dom";
import { LayoutDashboard, Building2, BedDouble, DoorOpen, UserRound, Stethoscope, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  role: "admin" | "staff";
}

const adminNav: NavItem[] = [
  { label: "Dashboard", to: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "Departments", to: "/admin/departments", icon: <Building2 className="w-4 h-4" /> },
  { label: "Rooms", to: "/admin/rooms", icon: <DoorOpen className="w-4 h-4" /> },
  { label: "Beds", to: "/admin/beds", icon: <BedDouble className="w-4 h-4" /> },
  { label: "Admissions", to: "/admin/admissions", icon: <UserRound className="w-4 h-4" /> },
  { label: "Devices", to: "/admin/devices", icon: <Stethoscope className="w-4 h-4" /> },
  { label: "Users", to: "/admin/users", icon: <Users className="w-4 h-4" /> },
];

const staffNav: NavItem[] = [
  { label: "Dashboard", to: "/staff", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "Rooms", to: "/staff/rooms", icon: <DoorOpen className="w-4 h-4" /> },
  { label: "Beds", to: "/staff/beds", icon: <BedDouble className="w-4 h-4" /> },
  { label: "Admissions", to: "/staff/admissions", icon: <UserRound className="w-4 h-4" /> },
  { label: "Devices", to: "/staff/devices", icon: <Stethoscope className="w-4 h-4" /> },
];

export const Sidebar = ({ role }: SidebarProps) => {
  const navItems = role === "admin" ? adminNav : staffNav;

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="h-14 flex items-center px-5 border-b border-gray-200">
        <span className="text-primary-600 font-bold text-lg tracking-tight">MediTrack</span>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/admin" || item.to === "/staff"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-600"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
