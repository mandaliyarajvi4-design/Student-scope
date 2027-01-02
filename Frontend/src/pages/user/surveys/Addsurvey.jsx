
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddSurvey() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/surveys",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const survey = response.data.survey || response.data;

      alert("Survey created successfully!");

      navigate(`/user/surveys/${survey._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Survey creation failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h1>Create New Survey</h1>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Survey Title</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter survey title"
          required
        />

        <label>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter survey description"
          rows="4"
        />

        <label>Category</label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Education">Education</option>
          <option value="Customer Feedback">Customer Feedback</option>
          <option value="Student Survey">Student Survey</option>
          <option value="Employee Survey">Employee Survey</option>
          <option value="General">General</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Survey"}
        </button>
      </form>
    </div>
  );
}

export default AddSurvey;
