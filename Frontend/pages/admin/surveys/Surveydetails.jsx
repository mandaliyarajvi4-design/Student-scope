
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function SurveyDetails() {
  const { id } = useParams();
  const [survey, setSurvey] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/admin/surveys/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setSurvey(res.data.survey || res.data))
    .catch(err => console.error(err));
  }, [id]);

  if (!survey) return <p>Loading survey...</p>;

  return (
    <div className="card">
      <h2>{survey.title}</h2>
      <p><b>Description:</b> {survey.description}</p>
      <p><b>Category:</b> {survey.category}</p>
      <p><b>Status:</b> {survey.status}</p>

      <h3>Questions</h3>

      {survey.questions?.map((q, index) => (
        <div className="question-card" key={q._id || index}>
          <b>{index + 1}. {q.questionText}</b>
          <p>Type: {q.questionType}</p>
          {q.options?.map(option => (
            <p key={option}>• {option}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default SurveyDetails;
