
import React, { useEffect, useState } from "react";
import axios from "axios";

function ResponseReport() {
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
    <>
      <h2>Response Summary</h2>
      <br />

      <div className="card table-container">
        <table>
          <thead>
            <tr>
              <th>Survey Title</th>
              <th>Total Responses</th>
            </tr>
          </thead>

          <tbody>
            {report.map((item, index) => (
              <tr key={item.surveyId || index}>
                <td>{item.title}</td>
                <td>{item.totalResponses}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ResponseReport;
