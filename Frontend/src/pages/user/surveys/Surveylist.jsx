
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Plus, Eye, Edit, Trash2 } from "lucide-react";

function SurveyList() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSurveys = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/surveys/my-surveys",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSurveys(response.data.surveys || response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load surveys.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const deleteSurvey = async (id) => {
    if (!window.confirm("Are you sure you want to delete this survey?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/surveys/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSurveys((previous) =>
        previous.filter((survey) => survey._id !== id)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>My Surveys</h1>

        <Link to="/user/surveys/add" className="primary-btn">
          <Plus size={17} /> Add Survey
        </Link>
      </div>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading surveys...</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Survey Title</th>
                <th>Category</th>
                <th>Questions</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {surveys.map((survey) => (
                <tr key={survey._id}>
                  <td>{survey.title}</td>
                  <td>{survey.category || "-"}</td>
                  <td>{survey.questions?.length || 0}</td>
                  <td>{survey.status}</td>

                  <td>
                    <div className="action-buttons">
                      <Link to={`/user/surveys/${survey._id}`}>
                        <Eye size={18} />
                      </Link>

                      <Link to={`/user/surveys/edit/${survey._id}`}>
                        <Edit size={18} />
                      </Link>

                      <button
                        onClick={() => deleteSurvey(survey._id)}
                        className="icon-delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {surveys.length === 0 && (
                <tr>
                  <td colSpan="5">No surveys found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SurveyList;
