
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

function QuestionList() {
  const { surveyId } = useParams();
  const [questions, setQuestions] = useState([]);

  const loadQuestions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/questions/survey/${surveyId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setQuestions(res.data.questions || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [surveyId]);

  const deleteQuestion = async (id) => {
    if (!window.confirm("Delete this question?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/questions/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      loadQuestions();
    } catch (err) {
      alert("Unable to delete question");
    }
  };

  return (
    <>
      <h2>Survey Questions</h2>
      <br />

      <Link
        to={`/user/surveys/${surveyId}/questions/add`}
        className="btn"
      >
        + Add Question
      </Link>

      <br /><br />

      <div className="card">
        {questions.map((q, index) => (
          <div className="question-card" key={q._id}>
            <h3>{index + 1}. {q.questionText}</h3>
            <p>Type: {q.questionType}</p>
            <p>Required: {q.required ? "Yes" : "No"}</p>

            <Link
              to={`/user/questions/edit/${q._id}`}
              className="btn"
            >
              Edit
            </Link>{" "}

            <button
              className="btn-danger"
              onClick={() => deleteQuestion(q._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default QuestionList;
