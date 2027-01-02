
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: "650px" }}>
        <h2>Welcome to Student Scope</h2>

        <p>
          Create, publish and manage online surveys easily.
        </p>

        <br />

        <Link to="/login" className="btn">
          Login
        </Link>{" "}

        <Link to="/register" className="btn">
          Register
        </Link>
      </div>
    </div>
  );
}

export default Home;
