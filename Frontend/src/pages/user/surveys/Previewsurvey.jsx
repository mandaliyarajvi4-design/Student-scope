
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Loader from "../../../components/Loader";

function PreviewSurvey() {
  const { id } = useParams();

  const [survey, setSurvey] = useState(null);
  const [loading, setLoading] = useState(true);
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
        setError(err.response?.data?.message || "Preview unavailable.");
      } finally {
        setLoading(false);
      }
    };

    fetchSurvey();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="survey-container">
      <h1>Survey Preview</h1>

      <div className="details-card">
        <h2>{survey.title}</h2>
        <p>{survey.description}</p>
        <p>Category: {survey.category}</p>

        {survey.questions?.map((question, index) => (
          <div className="question-card" key={question._id || index}>
            <h3>
              {index + 1}. {question.questionText}
            </h3>

            <p>Question Type: {question.questionType}</p>

            {question.options?.length > 0 && (
              <ul>
                {question.options.map((option, i) => (
                  <li key={i}>{option}</li>
                ))}
              </ul>
            )}

            <small>
              {question.required ? "Required" : "Optional"}
            </small>
          </div>
        ))}
      </div>

      <Link
        to={`/user/surveys/${id}/publish`}
        className="primary-btn"
      >
        Publish Survey
      </Link>
    </div>
  );
}

export default PreviewSurvey;
