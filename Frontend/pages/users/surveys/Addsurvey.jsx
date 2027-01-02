
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddSurvey() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: ""
  });

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/surveys",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Survey created successfully");
      navigate("/user/surveys");
    } catch (err) {
      alert(err.response?.data?.message || "Survey creation failed");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Create Survey</h2>
      <br />

      <div className="form-group">
        <label>Survey Title</label>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Category</label>
        <input
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          required
        />
      </div>

      <button className="btn">Create Survey</button>
    </form>
  );
}

export default AddSurvey;
