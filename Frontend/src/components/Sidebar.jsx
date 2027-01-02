
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FileText,
  User,
  BarChart3
} from "lucide-react";

function Sidebar({ role = "user" }) {
  const adminMenu = [
    { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Users", path: "/admin/users", icon: Users },
    { title: "Surveys", path: "/admin/surveys", icon: ClipboardList },
    { title: "My Profile", path: "/admin/profile", icon: User }
  ];

  const userMenu = [
    { title: "Dashboard", path: "/user/dashboard", icon: LayoutDashboard },
    { title: "My Surveys", path: "/user/surveys", icon: ClipboardList },
    { title: "Questions", path: "/user/questions", icon: FileText },
    { title: "Responses", path: "/user/responses", icon: Users },
    { title: "Reports", path: "/user/reports", icon: BarChart3 },
    { title: "My Profile", path: "/user/profile", icon: User }
  ];

  const menu = role === "superadmin" ? adminMenu : userMenu;

  return (
    <aside className="sidebar">
      <h3>{role === "superadmin" ? "Admin Panel" : "User Panel"}</h3>

      {menu.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <Icon size={19} />
            <span>{item.title}</span>
          </NavLink>
        );
      })}
    </aside>
  );
}

export default Sidebar;
