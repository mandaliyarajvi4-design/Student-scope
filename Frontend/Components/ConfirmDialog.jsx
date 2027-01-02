
import React from "react";

function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "#0008",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div className="card" style={{ width: "350px" }}>
        <h3>{message || "Are you sure?"}</h3>

        <br />

        <button className="btn-danger" onClick={onConfirm}>
          Yes
        </button>{" "}

        <button className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfirmDialog;
