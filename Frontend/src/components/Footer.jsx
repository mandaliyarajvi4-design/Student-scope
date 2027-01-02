
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>📋 Student Scope</h2>
          <p>
            Create, Manage and Share Surveys Easily.
            Make survey management simple and effective.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-section">
          <h3>Our Services</h3>
          <p>Create Surveys</p>
          <p>Share Surveys</p>
          <p>Collect Responses</p>
          <p>Generate Reports</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Student Scope. All Rights Reserved.
        </p>
        <p>BCA Semester 6 Internship Project</p>
      </div>

    </footer>
  );
}

export default Footer;
