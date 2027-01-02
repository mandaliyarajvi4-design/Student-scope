
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function SurveyDetails() {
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

  if (!survey) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>{survey.title}</h2>
      <p>{survey.description}</p>
      <p>Category: {survey.category}</p>
      <p>Status: {survey.status}</p>

      <h3>Questions</h3>

      {survey.questions?.map((q, index) => (
        <div className="question-card" key={q._id || index}>
          <b>{index + 1}. {q.questionText}</b>
          <p>Type: {q.questionType}</p>
        </div>
      ))}

      <Link to={`/user/surveys/preview/${id}`} className="btn">
        Preview Survey
      </Link>
    </div>
  );
}

export default SurveyDetails;
