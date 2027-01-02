
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ViewSurvey() {
  const { token } = useParams();
  const [survey, setSurvey] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/surveys/public/${token}`)
      .then(res => setSurvey(res.data.survey || res.data))
      .catch(err => setError(
        err.response?.data?.message || "Survey not found"
      ));
  }, [token]);

  if (error) return <div className="card">{error}</div>;
  if (!survey) return <div className="card">Loading survey...</div>;

  return (
    <div className="page-content">
      <div className="card">
        <h2>{survey.title}</h2>
        <p>{survey.description}</p>
        <br />
        <Link to={`/survey/${token}/fill`} className="btn">
          Fill Survey
        </Link>
      </div>
    </div>
  );
}

export default ViewSurvey;
