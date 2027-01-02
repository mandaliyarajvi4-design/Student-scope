
import React from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      <h3>Student Scope</h3>
      <div>
        <span>{user.name || "User"}</span>{" "}
        <button className="btn" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
