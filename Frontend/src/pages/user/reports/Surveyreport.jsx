
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function SurveyReport() {
  const { surveyId } = useParams();
  const navigate = useNavigate();

  const [survey, setSurvey] = useState(null);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getSurveyReport = async () => {
      try {
        const token = localStorage.getItem("token");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [surveyRes, responseRes] = await Promise.all([
          axios.get(
            `http://localhost:5000/api/surveys/${surveyId}`,
            config
          ),
          axios.get(
            `http://localhost:5000/api/responses/survey/${surveyId}`,
            config
          ),
        ]);

        setSurvey(surveyRes.data.survey || surveyRes.data);
        setResponses(
          responseRes.data.responses || responseRes.data
        );
      } catch (err) {
        setError(
          err.response?.data?.message || "Survey report load failed"
        );
      } finally {
        setLoading(false);
      }
    };

    getSurveyReport();
  }, [surveyId]);

  if (loading) return <p>Loading survey report...</p>;

  return (
    <div className="page-container">
      <h2>Survey Report</h2>

      {error && <p className="error">{error}</p>}

      {survey && (
        <>
          <div className="answer-card">
            <h3>{survey.title}</h3>

            <p>
              <strong>Description:</strong>{" "}
              {survey.description || "No description"}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {survey.status || "N/A"}
            </p>

            <p>
              <strong>Total Questions:</strong>{" "}
              {survey.questions?.length || 0}
            </p>
          </div>

          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Total Responses</h3>
              <h2>{responses.length}</h2>
            </div>

            <div className="dashboard-card">
              <h3>Survey Status</h3>
              <h2>{survey.status || "N/A"}</h2>
            </div>
          </div>
        </>
      )}

      <button className="btn" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}

export default SurveyReport;
