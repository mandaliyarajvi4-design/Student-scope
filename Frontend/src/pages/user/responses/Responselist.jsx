
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function ResponseList() {
  const { surveyId } = useParams();
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getResponses = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:5000/api/responses/survey/${surveyId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setResponses(res.data.responses || res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Responses load failed");
      } finally {
        setLoading(false);
      }
    };

    getResponses();
  }, [surveyId]);

  if (loading) return <p>Loading responses...</p>;

  return (
    <div className="page-container">
      <h2>Survey Responses</h2>
      {error && <p className="error">{error}</p>}

      {responses.length === 0 ? (
        <p>No responses received yet.</p>
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Respondent</th>
                <th>Submitted Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {responses.map((response, index) => (
                <tr key={response._id}>
                  <td>{index + 1}</td>
                  <td>{response.respondentName || "Anonymous"}</td>
                  <td>
                    {response.createdAt
                      ? new Date(response.createdAt).toLocaleString()
                      : "N/A"}
                  </td>
                  <td>
                    <Link
                      to={`/user/responses/${response._id}`}
                      className="btn btn-small"
                    >
                      View Details
                    </Link>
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

export default ResponseList;
