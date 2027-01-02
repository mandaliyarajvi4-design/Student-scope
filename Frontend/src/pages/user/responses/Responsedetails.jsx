
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ResponseDetails() {
  const { responseId } = useParams();
  const navigate = useNavigate();

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getResponse = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:5000/api/responses/${responseId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setResponse(res.data.response || res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Response not found"
        );
      } finally {
        setLoading(false);
      }
    };

    getResponse();
  }, [responseId]);

  if (loading) {
    return <p>Loading response...</p>;
  }

  if (error) {
    return (
      <div className="page-container">
        <p className="error">{error}</p>

        <button onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    );
  }

  const answers = response?.answers || [];

  return (
    <div className="page-container">
      <h2>Response Details</h2>

      <p>
        <strong>Respondent:</strong>{" "}
        {response.respondentName || "Anonymous"}
      </p>

      <p>
        <strong>Submitted Date:</strong>{" "}
        {response.createdAt
          ? new Date(response.createdAt).toLocaleString()
          : "N/A"}
      </p>

      <h3>Answers</h3>

      {answers.length === 0 ? (
        <p>No answers found.</p>
      ) : (
        answers.map((answer, index) => (
          <div className="answer-card" key={answer._id || index}>
            <h4>
              {index + 1}. {answer.questionText || "Question"}
            </h4>

            <p>
              {Array.isArray(answer.answer)
                ? answer.answer.join(", ")
                : answer.answer ?? "No answer"}
            </p>
          </div>
        ))
      )}

      <button
        className="btn"
        onClick={() => navigate(-1)}
      >
        Back
      </button>
    </div>
  );
}

export default ResponseDetails;
