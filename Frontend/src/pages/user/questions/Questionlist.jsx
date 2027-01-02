
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function QuestionList() {
  const { surveyId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getQuestions = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:5000/api/surveys/${surveyId}/questions`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQuestions(res.data.questions || res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Questions load failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteQuestion = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/questions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setQuestions((prev) => prev.filter((q) => q._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    getQuestions();
  }, [surveyId]);

  if (loading) return <p>Loading questions...</p>;

  return (
    <div className="page-container">
      <h2>Question List</h2>
      <Link to={`/user/surveys/${surveyId}/questions/add`} className="btn">
        + Add Question
      </Link>

      {error && <p className="error">{error}</p>}

      {questions.length === 0 ? (
        <p>No questions found.</p>
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Question</th>
                <th>Type</th>
                <th>Required</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q, index) => (
                <tr key={q._id}>
                  <td>{index + 1}</td>
                  <td>{q.questionText}</td>
                  <td>{q.questionType}</td>
                  <td>{q.required ? "Yes" : "No"}</td>
                  <td>
                    <Link
                      to={`/user/questions/edit/${q._id}`}
                      className="btn btn-small"
                    >
                      Edit
                    </Link>{" "}
                    <button
                      className="btn btn-danger btn-small"
                      onClick={() => deleteQuestion(q._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default QuestionList;
