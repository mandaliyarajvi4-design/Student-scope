
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function SubmitResponse() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/surveys/public/${token}`)
      .then(res => setSurvey(res.data.survey || res.data))
      .catch(() => setError("Unable to load survey"));
  }, [token]);

  const updateAnswer = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `http://localhost:5000/api/responses/${token}`,
        { answers }
      );

      navigate("/survey/thank-you");
    } catch (err) {
      setError(err.response?.data?.message || "Submission failed");
    }
  };

  if (error) return <div className="card">{error}</div>;
  if (!survey) return <div className="card">Loading...</div>;

  return (
    <div className="page-content">
      <form className="card" onSubmit={handleSubmit}>
        <h2>{survey.title}</h2>
        <p>{survey.description}</p>

        {survey.questions?.map((q, index) => {
          const id = q._id || `Q${index + 1}`;

          return (
            <div className="question-card" key={id}>
              <label>
                <strong>{index + 1}. {q.questionText}</strong>
              </label>

              {q.questionType === "long_text" ? (
                <textarea
                  required={q.required}
                  onChange={e => updateAnswer(id, e.target.value)}
                />
              ) : q.questionType === "radio" ||
                 q.questionType === "dropdown" ? (
                <select
                  required={q.required}
                  defaultValue=""
                  onChange={e => updateAnswer(id, e.target.value)}
                >
                  <option value="">Select answer</option>
                  {q.options?.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              ) : q.questionType === "checkbox" ? (
                q.options?.map(option => (
                  <label key={option} style={{ display: "block" }}>
                    <input
                      type="checkbox"
                      onChange={e => {
                        const old = answers[id] || [];
                        updateAnswer(
                          id,
                          e.target.checked
                            ? [...old, option]
                            : old.filter(item => item !== option)
                        );
                      }}
                    /> {option}
                  </label>
                ))
              ) : q.questionType === "yes_no" ? (
                <select
                  required={q.required}
                  onChange={e => updateAnswer(id, e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              ) : q.questionType === "rating" ? (
                <select
                  required={q.required}
                  onChange={e => updateAnswer(id, e.target.value)}
                >
                  <option value="">Select rating</option>
                  {[1, 2, 3, 4, 5].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={q.questionType === "date" ? "date" : "text"}
                  required={q.required}
                  onChange={e => updateAnswer(id, e.target.value)}
                />
              )}
            </div>
          );
        })}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button className="btn" type="submit">
          Submit Response
        </button>
      </form>
    </div>
  );
}

export default SubmitResponse;
