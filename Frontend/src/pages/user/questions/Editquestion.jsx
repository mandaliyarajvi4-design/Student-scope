
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditQuestion() {
  const { questionId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    questionText: "",
    questionType: "short_text",
    options: "",
    required: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const getQuestion = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:5000/api/questions/${questionId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const q = res.data.question || res.data;

        setForm({
          questionText: q.questionText || "",
          questionType: q.questionType || "short_text",
          options: (q.options || []).join("\n"),
          required: Boolean(q.required),
        });
      } catch (err) {
        setError(err.response?.data?.message || "Question not found");
      } finally {
        setLoading(false);
      }
    };

    getQuestion();
  }, [questionId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const options = ["radio", "checkbox", "dropdown"].includes(
        form.questionType
      )
        ? form.options.split("\n").map((x) => x.trim()).filter(Boolean)
        : [];

      await axios.put(
        `http://localhost:5000/api/questions/${questionId}`,
        {
          questionText: form.questionText,
          questionType: form.questionType,
          options,
          required: form.required,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Question updated successfully!");
      navigate(-1);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading question...</p>;

  const needsOptions = ["radio", "checkbox", "dropdown"].includes(
    form.questionType
  );

  return (
    <div className="form-container">
      <h2>Edit Question</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Question</label>
        <input
          name="questionText"
          value={form.questionText}
          onChange={handleChange}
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
            <label>Options (one per line)</label>
            <textarea
              name="options"
              value={form.options}
              onChange={handleChange}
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

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Question"}
        </button>
      </form>
    </div>
  );
}

export default EditQuestion;
