
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../../../components/Loader";

function SubmitResponse() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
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
        setError(err.response?.data?.message || "Survey not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchSurvey();
  }, [token]);

  const updateAnswer = (id, value) => {
    setAnswers((previous) => ({
      ...previous,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const missing = survey.questions.find((question, index) => {
      if (!question.required) return false;

      const id = question._id || question.questionId || String(index);
      const answer = answers[id];

      return (
        answer === undefined ||
        answer === "" ||
        (Array.isArray(answer) && answer.length === 0)
      );
    });

    if (missing) {
      setError("Please answer all required questions.");
      return;
    }

    const responseAnswers = survey.questions.map((question, index) => {
      const id = question._id || question.questionId || String(index);

      return {
        questionId: id,
        questionText: question.questionText,
        answer: answers[id] ?? ""
      };
    });

    try {
      await axios.post(
        `http://localhost:5000/api/responses/public/${token}`,
        { answers: responseAnswers }
      );

      navigate("/survey/thank-you");
    } catch (err) {
      setError(
        err.response?.data?.message || "Response submission failed."
      );
    }
  };

  if (loading) return <Loader />;

  if (!survey) return <p>{error || "Survey not found."}</p>;

  return (
    <div className="survey-container">
      <h2>{survey.title}</h2>
      <p>{survey.description}</p>

      <form onSubmit={handleSubmit}>
        {error && <p className="error-message">{error}</p>}

        {survey.questions?.map((question, index) => {
          const id = question._id || question.questionId || String(index);
          const type = question.questionType;

          return (
            <div className="question-card" key={id}>
              <label>
                {index + 1}. {question.questionText}
                {question.required && " *"}
              </label>

              {["short_text", "date"].includes(type) && (
                <input
                  type={type === "date" ? "date" : "text"}
                  value={answers[id] || ""}
                  onChange={(e) => updateAnswer(id, e.target.value)}
                  required={question.required}
                />
              )}

              {type === "long_text" && (
                <textarea
                  value={answers[id] || ""}
                  onChange={(e) => updateAnswer(id, e.target.value)}
                  required={question.required}
                />
              )}

              {["radio", "dropdown"].includes(type) && (
                <select
                  value={answers[id] || ""}
                  onChange={(e) => updateAnswer(id, e.target.value)}
                  required={question.required}
                >
                  <option value="">Select Answer</option>
                  {question.options?.map((option, i) => (
                    <option key={i} value={option}>{option}</option>
                  ))}
                </select>
              )}

              {type === "radio" && (
                <div>
                  {question.options?.map((option, i) => (
                    <label key={i}>
                      <input
                        type="radio"
                        name={id}
                        value={option}
                        checked={answers[id] === option}
                        onChange={() => updateAnswer(id, option)}
                        required={question.required && i === 0}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {type === "checkbox" && (
                <div>
                  {question.options?.map((option, i) => (
                    <label key={i}>
                      <input
                        type="checkbox"
                        checked={(answers[id] || []).includes(option)}
                        onChange={(e) => {
                          const current = answers[id] || [];
                          const updated = e.target.checked
                            ? [...current, option]
                            : current.filter((item) => item !== option);

                          updateAnswer(id, updated);
                        }}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {type === "rating" && (
                <select
                  value={answers[id] || ""}
                  onChange={(e) => updateAnswer(id, e.target.value)}
                  required={question.required}
                >
                  <option value="">Select Rating</option>
                  {[1, 2, 3, 4, 5].map((number) => (
                    <option key={number} value={number}>
                      {number} Star
                    </option>
                  ))}
                </select>
              )}

              {type === "yes_no" && (
                <select
                  value={answers[id] || ""}
                  onChange={(e) => updateAnswer(id, e.target.value)}
                  required={question.required}
                >
                  <option value="">Select Answer</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              )}
            </div>
          );
        })}

        <button type="submit">Submit Response</button>
      </form>
    </div>
  );
}

export default SubmitResponse;
