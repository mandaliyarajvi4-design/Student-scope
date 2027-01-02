
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function AddQuestion() {
  const { surveyId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    questionText: "",
    questionType: "short_text",
    options: "",
    required: false,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const options = ["radio", "checkbox", "dropdown"].includes(
        form.questionType
      )
        ? form.options.split("\n").map((item) => item.trim()).filter(Boolean)
        : [];

      await axios.post(
        `http://localhost:5000/api/surveys/${surveyId}/questions`,
        {
          questionText: form.questionText,
          questionType: form.questionType,
          options,
          required: form.required,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Question added successfully!");
      navigate(`/user/surveys/${surveyId}/questions`);
    } catch (err) {
      setError(err.response?.data?.message || "Question add failed");
    } finally {
      setLoading(false);
    }
  };

  const needsOptions = ["radio", "checkbox", "dropdown"].includes(
    form.questionType
  );

  return (
    <div className="form-container">
      <h2>Add Question</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Question</label>
        <input
          type="text"
          name="questionText"
          value={form.questionText}
          onChange={handleChange}
          placeholder="Enter your question"
          required
        />

        <label>Question Type</label>
        <select
          name="questionType"
          value={form.questionType}
          onChange={handleChange}
        >
          <option value="short_text">Short Text</option>
          <option value="long_text">Long Text</option>
          <option value="radio">Radio</option>
          <option value="checkbox">Checkbox</option>
          <option value="dropdown">Dropdown</option>
          <option value="rating">Rating (1–5)</option>
          <option value="yes_no">Yes / No</option>
          <option value="date">Date</option>
        </select>

        {needsOptions && (
          <>
            <label>Options (one option per line)</label>
            <textarea
              name="options"
              value={form.options}
              onChange={handleChange}
              placeholder={"Excellent\nGood\nAverage"}
              rows="4"
              required
            />
          </>
        )}

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="required"
            checked={form.required}
            onChange={handleChange}
          />
          Required Question
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Question"}
        </button>
      </form>
    </div>
  );
}

export default AddQuestion;
