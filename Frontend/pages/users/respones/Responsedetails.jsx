
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function ResponseDetails() {
  const { id } = useParams();
  const [response, setResponse] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/responses/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setResponse(res.data.response || res.data))
    .catch(err => console.error(err));
  }, [id]);

  if (!response) return <p>Loading response...</p>;

  return (
    <div className="card">
      <h2>Response Details</h2>

      <p>
        <b>Submitted:</b>{" "}
        {new Date(response.submittedAt).toLocaleString()}
      </p>

      <hr />

      {response.answers?.map((item, index) => (
        <div className="question-card" key={item.questionId || index}>
          <h4>{index + 1}. {item.questionText}</h4>
          <p>
            <b>Answer:</b>{" "}
            {Array.isArray(item.answer)
              ? item.answer.join(", ")
              : String(item.answer ?? "")}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ResponseDetails;
