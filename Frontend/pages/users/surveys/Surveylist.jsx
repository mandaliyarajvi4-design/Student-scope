
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function SurveyList() {
  const [surveys, setSurveys] = useState([]);

  const loadSurveys = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/surveys/my-surveys",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSurveys(res.data.surveys || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSurveys();
  }, []);

  const deleteSurvey = async id => {
    if (!window.confirm("Delete this survey?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/surveys/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      loadSurveys();
    } catch (err) {
      alert("Unable to delete survey");
    }
  };

  return (
    <>
      <h2>My Survey Forms</h2>
      <br />

      <Link to="/user/surveys/add" className="btn">
        + Create Survey
      </Link>

      <br /><br />

      <div className="card table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {surveys.map(survey => (
              <tr key={survey._id}>
                <td>{survey.title}</td>
                <td>{survey.category}</td>
                <td>{survey.status}</td>
                <td>
                  <Link to={`/user/surveys/${survey._id}`} className="btn">
                    View
                  </Link>{" "}
                  <Link to={`/user/surveys/edit/${survey._id}`} className="btn">
                    Edit
                  </Link>{" "}
                  <button
                    className="btn-danger"
                    onClick={() => deleteSurvey(survey._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default SurveyList;
