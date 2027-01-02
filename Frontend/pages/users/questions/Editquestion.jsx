
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditQuestion() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    questionText: "",
    questionType: "short_text",
    options: [],
    required: false
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/questions/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      const q = res.data.question || res.data;

      setForm({
        questionText: q.questionText || "",
        questionType: q.questionType || "short_text",
        options: q.options || [],
        required: q.required || false
      });
    })
    .catch(err => console.error(err));
  }, [id]);

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/questions/${id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Question updated successfully");
      navigate(-1);
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Edit Question</h2>
      <br />

      <div className="form-group">
        <label>Question Text</label>
        <input
          value={form.questionText}
          onChange={e =>
            setForm({ ...form, questionText: e.target.value })
          }
          required
        />
      </div>

      <div className="form-group">
        <label>Question Type</label>
        <select
          value={form.questionType}
          onChange={e =>
            setForm({
              ...form,
              questionType: e.target.value,
              options: []
            })
          }
        >
          <option value="short_text">Short Text</option>
          <option value="long_text">Long Text</option>
          <option value="radio">Radio Button</option>
          <option value="checkbox">Checkbox</option>
          <option value="dropdown">Dropdown</option>
          <option value="rating">Rating</option>
          <option value="yes_no">Yes / No</option>
          <option value="date">Date</option>
        </select>
      </div>

      {["radio", "checkbox", "dropdown"].includes(form.questionType) && (
        <div className="form-group">
          <label>Options (one per line)</label>
          <textarea
            value={form.options.join("\n")}
            onChange={e =>
              setForm({
                ...form,
                options: e.target.value.split("\n")
              })
            }
          />
        </div>
      )}

      <label>
        <input
          type="checkbox"
          checked={form.required}
          onChange={e =>
            setForm({ ...form, required: e.target.checked })
          }
        /> Required
      </label>

      <br /><br />

      <button className="btn">Update Question</button>
    </form>
  );
}

export default EditQuestion;
