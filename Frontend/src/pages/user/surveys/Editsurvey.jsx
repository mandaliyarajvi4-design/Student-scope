
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditSurvey() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: ""
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `http://localhost:5000/api/surveys/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const survey = response.data.survey || response.data;

        setFormData({
          title: survey.title || "",
          description: survey.description || "",
          category: survey.category || ""
        });
      } catch (err) {
        setError(err.response?.data?.message || "Survey not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchSurvey();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/surveys/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Survey updated successfully!");
      navigate(`/user/surveys/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="form-card">
      <h1>Edit Survey</h1>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Survey Title</label>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />

        <label>Category</label>

        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <button type="submit">Update Survey</button>
      </form>
    </div>
  );
}

export default EditSurvey;
