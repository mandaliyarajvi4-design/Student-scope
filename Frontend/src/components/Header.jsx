
import { Link, useNavigate } from "react-router-dom";
import { ClipboardList, LogOut } from "lucide-react";

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <ClipboardList size={28} />
          Survey Generator
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>

          {user ? (
            <>
              <span>{user.name}</span>
              <button onClick={logout} className="register-btn">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="register-btn">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
