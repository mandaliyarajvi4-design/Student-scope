
import React from "react";
import { Link } from "react-router-dom";

function ThankYou() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Thank You!</h2>
        <p>Your survey response has been submitted successfully.</p>
        <br />
        <Link to="/" className="btn">Go Home</Link>
      </div>
    </div>
  );
}

export default ThankYou;
