
import React, { useState } from "react";
import axios from "axios";

function ChangePassword() {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/auth/change-password",
        {
          oldPassword: form.oldPassword,
          newPassword: form.newPassword
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Password changed successfully");

      setForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
    } catch (err) {
      alert(err.response?.data?.message || "Password change failed");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Change Password</h2>
      <br />

      {["oldPassword", "newPassword", "confirmPassword"].map(field => (
        <div className="form-group" key={field}>
          <label>{field === "oldPassword" ? "Old Password" :
            field === "newPassword" ? "New Password" : "Confirm Password"}</label>

          <input
            type="password"
            name={field}
            value={form[field]}
            onChange={handleChange}
            required
            minLength={6}
          />
        </div>
      ))}

      <button className="btn">Change Password</button>
    </form>
  );
}

export default ChangePassword;
