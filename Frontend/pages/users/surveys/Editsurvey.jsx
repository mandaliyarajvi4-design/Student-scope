
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditSurvey() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: ""
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/surveys/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      const survey = res.data.survey || res.data;
      setForm({
        title: survey.title || "",
        description: survey.description || "",
        category: survey.category || ""
      });
    })
    .catch(err => console.error(err));
  }, [id]);

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/surveys/${id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Survey updated successfully");
      navigate("/user/surveys");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Edit Survey</h2>
      <br />

      {["title", "description", "category"].map(field => (
        <div className="form-group" key={field}>
          <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>

          {field === "description" ? (
            <textarea
              value={form[field]}
              onChange={e => setForm({ ...form, [field]: e.target.value })}
            />
          ) : (
            <input
              value={form[field]}
              onChange={e => setForm({ ...form, [field]: e.target.value })}
              required
            />
          )}
        </div>
      ))}

      <button className="btn">Update Survey</button>
    </form>
  );
}

export default EditSurvey;
