
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function SurveyReport() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/reports/summary", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setReport(res.data.report || []))
    .catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h2>Survey Statistics</h2>
      <br />

      {report.length > 0 ? (
        <div style={{ width: "100%", height: 350 }}>
          <ResponsiveContainer>
            <BarChart data={report}>
              <XAxis dataKey="title" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalResponses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p>No report data available.</p>
      )}
    </div>
  );
}

export default SurveyReport;
