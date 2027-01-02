
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../../../components/Loader";

function ViewSurvey() {
  const { token } = useParams();

  const [survey, setSurvey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/surveys/public/${token}`
        );

        setSurvey(response.data.survey || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Survey not found."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSurvey();
  }, [token]);

  if (loading) return <Loader />;

  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="survey-container">
      <h1>{survey.title}</h1>
      <p>{survey.description}</p>

      <p>Category: {survey.category}</p>

      <h3>Survey Questions</h3>

      {survey.questions?.map((question, index) => (
        <div className="question-card" key={question._id || index}>
          <strong>
            {index + 1}. {question.questionText}
          </strong>

          <p>Type: {question.questionType}</p>
          {question.required && <small>Required</small>}
        </div>
      ))}

      <Link to={`/survey/${token}/submit`} className="primary-btn">
        Start Survey
      </Link>
    </div>
  );
}

export default ViewSurvey;
