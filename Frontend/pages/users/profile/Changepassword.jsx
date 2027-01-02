
import React, { useState } from "react";
import axios from "axios";

function ChangePassword() {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage("");

    if (form.newPassword !== form.confirmPassword) {
      setMessage("New password and confirm password do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:5000/api/auth/change-password",
        {
          oldPassword: form.oldPassword,
          newPassword: form.newPassword
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message || "Password changed successfully");

      setForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Password change failed"
      );
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Change Password</h2>
      <br />

      {["oldPassword", "newPassword", "confirmPassword"].map(field => (
        <div className="form-group" key={field}>
          <label>
            {field === "oldPassword"
              ? "Old Password"
              : field === "newPassword"
              ? "New Password"
              : "Confirm New Password"}
          </label>

          <input
            type="password"
            name={field}
            value={form[field]}
            onChange={e =>
              setForm({ ...form, [field]: e.target.value })
            }
            required
            minLength={6}
          />
        </div>
      ))}

      {message && <p>{message}</p>}

      <button className="btn">Change Password</button>
    </form>
  );
}

export default ChangePassword;
