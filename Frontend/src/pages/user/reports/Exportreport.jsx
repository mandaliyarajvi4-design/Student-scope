
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ExportReport() {
  const { surveyId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const exportCSV = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/responses/survey/${surveyId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const responses = res.data.responses || res.data;

      if (!Array.isArray(responses) || responses.length === 0) {
        setError("No responses available to export.");
        return;
      }

      const rows = [
        ["Respondent", "Submitted Date", "Answers"],
        ...responses.map((item) => [
          item.respondentName || "Anonymous",
          item.createdAt
            ? new Date(item.createdAt).toLocaleString()
            : "",
          (item.answers || [])
            .map((answer) => {
              const value = Array.isArray(answer.answer)
                ? answer.answer.join(", ")
                : answer.answer ?? "";

              return `${answer.questionText || "Question"}: ${value}`;
            })
            .join(" | "),
        ]),
      ];

      const escapeCSV = (value) =>
        `"${String(value).replace(/"/g, '""')}"`;

      const csvContent = rows
        .map((row) => row.map(escapeCSV).join(","))
        .join("\n");

      const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `survey-report-${surveyId}.csv`;
      link.click();

      URL.revokeObjectURL(url);
    } catch (err) {
      setError(
        err.response?.data?.message || "Export failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Export Survey Report</h2>

      <p>
        Download your survey responses in CSV format.
        You can open this file in Microsoft Excel.
      </p>

      {error && <p className="error">{error}</p>}

      <button
        className="btn"
        onClick={exportCSV}
        disabled={loading}
      >
        {loading ? "Exporting..." : "Download CSV Report"}
      </button>

      <button
        className="btn btn-secondary"
        onClick={() => navigate(-1)}
      >
        Back
      </button>
    </div>
  );
}

export default ExportReport;
