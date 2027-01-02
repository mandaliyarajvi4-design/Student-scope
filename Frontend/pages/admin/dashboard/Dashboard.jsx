
import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSurveys: 0,
    publishedSurveys: 0,
    totalResponses: 0
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setStats(res.data.stats || res.data))
    .catch(err => console.error(err));
  }, []);

  return (
    <>
      <h2>Super Admin Dashboard</h2>
      <br />

      <div className="card-grid">
        <div className="card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>

        <div className="card">
          <h3>Total Surveys</h3>
          <p className="stat-number">{stats.totalSurveys}</p>
        </div>

        <div className="card">
          <h3>Published Surveys</h3>
          <p className="stat-number">{stats.publishedSurveys}</p>
        </div>

        <div className="card">
          <h3>Total Responses</h3>
          <p className="stat-number">{stats.totalResponses}</p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
