
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function SurveyList() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/admin/surveys",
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

    fetchSurveys();
  }, []);

  return (
    <div className="page-container">
      <h1>All Surveys</h1>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading surveys...</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Questions</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {surveys.map((survey) => (
                <tr key={survey._id}>
                  <td>{survey.title}</td>
                  <td>{survey.category || "-"}</td>
                  <td>{survey.status}</td>
                  <td>{survey.questions?.length || 0}</td>
                  <td>
                    <Link to={`/admin/surveys/${survey._id}`}>
                      View Details
                    </Link>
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
