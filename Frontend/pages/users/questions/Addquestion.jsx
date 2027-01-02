
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function AddQuestion() {
  const { surveyId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    questionText: "",
    questionType: "short_text",
    options: [],
    required: true
  });

  const [option, setOption] = useState("");

  const optionTypes = ["radio", "checkbox", "dropdown"];

  const addOption = () => {
    if (option.trim()) {
      setForm({
        ...form,
        options: [...form.options, option.trim()]
      });
      setOption("");
    }
  };

  const removeOption = (index) => {
    setForm({
      ...form,
      options: form.options.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      optionTypes.includes(form.questionType) &&
      form.options.length < 2
    ) {
      alert("Please add at least two options");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5000/api/questions/${surveyId}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Question added successfully");

      navigate(`/user/surveys/${surveyId}/questions`);
    } catch (err) {
      alert(err.response?.data?.message || "Unable to add question");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add Survey Question</h2>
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

      {optionTypes.includes(form.questionType) && (
        <div className="form-group">
          <label>Question Options</label>

          <input
            value={option}
            onChange={e => setOption(e.target.value)}
            placeholder="Enter option"
          />

          <button type="button" className="btn" onClick={addOption}>
            Add Option
          </button>

          {form.options.map((item, index) => (
            <p key={index}>
              {item}{" "}
              <button
                type="button"
                className="btn-danger"
                onClick={() => removeOption(index)}
              >
                Remove
              </button>
            </p>
          ))}
        </div>
      )}

      <div className="form-group">
        <label>
          <input
            type="checkbox"
            checked={form.required}
            onChange={e =>
              setForm({ ...form, required: e.target.checked })
            }
          />{" "}
          Required Question
        </label>
      </div>

      <button className="btn">Save Question</button>
    </form>
  );
}

export default AddQuestion;
