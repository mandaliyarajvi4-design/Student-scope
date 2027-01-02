
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function PreviewSurvey() {
  const { id } = useParams();
  const [survey, setSurvey] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/surveys/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setSurvey(res.data.survey || res.data))
    .catch(err => console.error(err));
  }, [id]);

  if (!survey) return <p>Loading preview...</p>;

  return (
    <div className="card">
      <h2>{survey.title}</h2>
      <p>{survey.description}</p>

      {survey.questions?.map((q, index) => (
        <div className="question-card" key={q._id || index}>
          <h4>{index + 1}. {q.questionText}</h4>

          {q.questionType === "radio" ||
           q.questionType === "checkbox" ||
           q.questionType === "dropdown" ? (
            q.options?.map(option => (
              <p key={option}>○ {option}</p>
            ))
          ) : (
            <p>Answer type: {q.questionType}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default PreviewSurvey;
