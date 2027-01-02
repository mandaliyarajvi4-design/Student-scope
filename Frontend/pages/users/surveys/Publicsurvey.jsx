

import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function PublishSurvey() {
  const { id } = useParams();
  const [link, setLink] = useState("");

  const publish = async status => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.patch(
        `http://localhost:5000/api/surveys/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (status === "published") {
        const publicLink = res.data.publicLink;
        setLink(
          publicLink?.startsWith("http")
            ? publicLink
            : `${window.location.origin}/survey/${publicLink}`
        );
      } else {
        setLink("");
      }

      alert(`Survey ${status} successfully`);
    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    }
  };

  return (
    <div className="card">
      <h2>Publish Survey</h2>
      <br />

      <button className="btn-success" onClick={() => publish("published")}>
        Publish
      </button>{" "}

      <button className="btn-danger" onClick={() => publish("draft")}>
        Unpublish
      </button>

      {link && (
        <div style={{ marginTop: "20px" }}>
          <p>Shareable Survey Link:</p>
          <input value={link} readOnly />
          <br /><br />
          <button
            className="btn"
            onClick={() => navigator.clipboard.writeText(link)}
          >
            Copy Link
          </button>
        </div>
      )}
    </div>
  );
}

export default PublishSurvey;
