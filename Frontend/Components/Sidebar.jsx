
import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar({ role = "user" }) {
  const adminLinks = [
    ["Dashboard", "/admin/dashboard"],
    ["All Users", "/admin/users"],
    ["All Surveys", "/admin/surveys"],
    ["My Profile", "/admin/profile"],
    ["Change Password", "/admin/change-password"]
  ];

  const userLinks = [
    ["Dashboard", "/user/dashboard"],
    ["My Surveys", "/user/surveys"],
    ["Create Survey", "/user/surveys/add"],
    ["Responses", "/user/responses"],
    ["Reports", "/user/reports"],
    ["My Profile", "/user/profile"],
    ["Change Password", "/user/change-password"]
  ];

  const links = role === "superadmin" ? adminLinks : userLinks;

  return (
    <aside className="sidebar">
      <h2>Student Scope</h2>

      {links.map(([name, path]) => (
        <NavLink key={path} to={path}>
          {name}
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;
