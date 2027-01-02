
import React, { useState } from "react";
import axios from "axios";

function ExportReport() {
  const [loading, setLoading] = useState(false);

  const downloadReport = async (format) => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/reports/export?format=${format}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          },
          responseType: "blob"
        }
      );

      const blob = new Blob([res.data], {
        type: format === "pdf"
          ? "application/pdf"
          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `survey-report.${format === "excel" ? "xlsx" : "pdf"}`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert(err.response?.data?.message || "Download failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Download Survey Reports</h2>
      <br />

      <button
        className="btn"
        disabled={loading}
        onClick={() => downloadReport("pdf")}
      >
        Download PDF
      </button>

      {" "}

      <button
        className="btn-success"
        disabled={loading}
        onClick={() => downloadReport("excel")}
      >
        Download Excel
      </button>

      {loading && <p>Preparing report...</p>}
    </div>
  );
}

export default ExportReport;
