
import React, { useEffect, useState } from "react";
import axios from "axios";

function ResponseReport() {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/reports/summary",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReport(response.data.report || response.data);
    } catch (error) {
      console.log("Report Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h3>Loading Report...</h3>;
  }

  return (
    <div className="page-content">
      <h2>Response Report</h2>

      {report.length === 0 ? (
        <p>No response report available.</p>
      ) : (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Survey Title</th>
                <th>Total Responses</th>
              </tr>
            </thead>

            <tbody>
              {report.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{item.title}</td>
                  <td>{item.totalResponses}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ResponseReport;