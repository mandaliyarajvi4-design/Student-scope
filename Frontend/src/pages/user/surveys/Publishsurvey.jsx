
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function PublishSurvey() {
  const { id } = useParams();

  const [survey, setSurvey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/surveys/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSurvey(response.data.survey || response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Survey not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchSurvey();
  }, [id, token]);

  const updateStatus = async () => {
    const newStatus =
      survey.status === "published" ? "draft" : "published";

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/surveys/${id}/publish`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSurvey(response.data.survey || {
        ...survey,
        status: newStatus
      });

      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update survey status."
      );
    }
  };

  if (loading) return <p>Loading survey...</p>;
  if (!survey) return <p>{error || "Survey not found."}</p>;

  return (
    <div className="details-card">
      <h1>Publish Survey</h1>

      {error && <p className="error-message">{error}</p>}

      <h3>{survey.title}</h3>

      <p>
        Current Status: <strong>{survey.status}</strong>
      </p>

      <button onClick={updateStatus}>
        {survey.status === "published"
          ? "Unpublish Survey"
          : "Publish Survey"}
      </button>

      {survey.status === "published" && survey.publicLink && (
        <div>
          <h3>Share Survey</h3>

          <p>
            {`${window.location.origin}/survey/${survey.publicLink}`}
          </p>

          <button
            onClick={() =>
              navigator.clipboard.writeText(
                `${window.location.origin}/survey/${survey.publicLink}`
              )
            }
          >
            Copy Survey Link
          </button>
        </div>
      )}

      <p>
        <Link to="/user/surveys">Back to My Surveys</Link>
      </p>
    </div>
  );
}

export default PublishSurvey;
