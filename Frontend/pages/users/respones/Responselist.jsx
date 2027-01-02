
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ResponseList() {
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/responses/my-responses", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setResponses(res.data.responses || []))
    .catch(err => console.error(err));
  }, []);

  return (
    <>
      <h2>Survey Responses</h2>
      <br />

      <div className="card table-container">
        <table>
          <thead>
            <tr>
              <th>Survey</th>
              <th>Submitted At</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {responses.map(response => (
              <tr key={response._id}>
                <td>{response.surveyId?.title || "Survey"}</td>
                <td>
                  {response.submittedAt
                    ? new Date(response.submittedAt).toLocaleString()
                    : "-"}
                </td>
                <td>
                  <Link
                    to={`/user/responses/${response._id}`}
                    className="btn"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ResponseList;
