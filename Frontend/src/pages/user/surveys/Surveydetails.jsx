
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function SurveyDetails() {
  const { id } = useParams();

  const [survey, setSurvey] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const token = localStorage.getItem("token");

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
      }
    };

    fetchSurvey();
  }, [id]);

  if (error) return <p className="error-message">{error}</p>;
  if (!survey) return <p>Loading survey...</p>;

  return (
    <div className="details-card">
      <h1>{survey.title}</h1>

      <p>{survey.description}</p>

      <p><strong>Category:</strong> {survey.category}</p>
      <p><strong>Status:</strong> {survey.status}</p>

      <p>
        <strong>Total Questions:</strong>{" "}
        {survey.questions?.length || 0}
      </p>

      <div className="action-buttons">
        <Link
          to={`/user/surveys/edit/${survey._id}`}
          className="primary-btn"
        >
          Edit Survey
        </Link>

        <Link
          to={`/user/surveys/${survey._id}/questions`}
          className="secondary-btn"
        >
          Manage Questions
        </Link>

        <Link
          to={`/user/surveys/${survey._id}/preview`}
          className="secondary-btn"
        >
          Preview
        </Link>
      </div>

      <h2>Survey Questions</h2>

      {survey.questions?.map((question, index) => (
        <div className="question-card" key={question._id || index}>
          <h3>
            {index + 1}. {question.questionText}
          </h3>

          <p>Type: {question.questionType}</p>

          <p>
            Required: {question.required ? "Yes" : "No"}
          </p>

          {question.options?.length > 0 && (
            <ul>
              {question.options.map((option, i) => (
                <li key={i}>{option}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default SurveyDetails;
