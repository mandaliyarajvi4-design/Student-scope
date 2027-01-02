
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
          `http://localhost:5000/api/admin/surveys/${id}`,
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
  if (!survey) return <p>Loading survey details...</p>;

  return (
    <div className="details-card">
      <h1>{survey.title}</h1>

      <p><strong>Description:</strong> {survey.description}</p>
      <p><strong>Category:</strong> {survey.category}</p>
      <p><strong>Status:</strong> {survey.status}</p>
      <p><strong>Total Questions:</strong> {survey.questions?.length || 0}</p>

      <h3>Questions</h3>

      {survey.questions?.map((question, index) => (
        <div className="question-card" key={question._id || index}>
          <strong>{index + 1}. {question.questionText}</strong>
          <p>Type: {question.questionType}</p>
          <p>Required: {question.required ? "Yes" : "No"}</p>

          {question.options?.length > 0 && (
            <p>Options: {question.options.join(", ")}</p>
          )}
        </div>
      ))}

      <Link to="/admin/surveys">Back to Surveys</Link>
    </div>
  );
}

export default SurveyDetails;
