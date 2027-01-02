
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Admin.css";

function SurveyList() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSurveys = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/admin/surveys",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data =
        res.data.surveys || res.data.data || [];

      setSurveys(Array.isArray(data) ? data : []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load surveys"
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteSurvey = async (id) => {
    if (!window.confirm("Delete this survey?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/surveys/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Survey deleted successfully");
      fetchSurveys();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete survey"
      );
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const published = surveys.filter(
    s => s.status?.toLowerCase() === "published"
  ).length;

  return (
    <div className="admin-page">

      <div className="admin-heading">
        <div>
          <h1>All Surveys</h1>
          <p>Manage and monitor all survey forms.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={fetchSurveys}
        >
          ↻ Refresh
        </button>
      </div>

      <div className="survey-stats">

        <div className="stat-card">
          <h3>Total Surveys</h3>
          <h2>{surveys.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Published Surveys</h3>
          <h2>{published}</h2>
        </div>

        <div className="stat-card">
          <h3>Draft Surveys</h3>
          <h2>{surveys.length - published}</h2>
        </div>

      </div>

      <div className="survey-table-card">

        <h2>Survey Management</h2>

        {loading ? (
          <p className="loading">Loading surveys...</p>
        ) : error ? (
          <div className="error-message">
            {error}
            <button onClick={fetchSurveys}>
              Try Again
            </button>
          </div>
        ) : surveys.length === 0 ? (
          <p className="empty-message">
            No surveys found.
          </p>
        ) : (

          <div className="table-responsive">

            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Questions</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {surveys.map(survey => (

                  <tr key={survey._id}>

                    <td>{survey.title || "Untitled"}</td>

                    <td>{survey.category || "General"}</td>

                    <td>
                      <span className={
                        survey.status?.toLowerCase() === "published"
                          ? "published"
                          : "draft"
                      }>
                        {survey.status || "Draft"}
                      </span>
                    </td>

                    <td>
                      {survey.questions?.length || 0}
                    </td>

                    <td>
                      <Link
                        to={`/admin/surveys/${survey._id}`}
                        className="view-btn"
                      >
                        View Details
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() => deleteSurvey(survey._id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>

                ))}
              </tbody>
            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default SurveyList;

