
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function MyProfile() {
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");

  const [formData, setFormData] = useState({
    name: savedUser?.name || "",
    email: savedUser?.email || "",
    mobile: savedUser?.mobile || ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        "http://localhost:5000/api/admin/profile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updatedUser = response.data.user || response.data;

      localStorage.setItem("user", JSON.stringify(updatedUser));
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Profile update failed.");
    }
  };

  return (
    <div className="form-card">
      <h1>My Profile</h1>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input value={formData.email} disabled />

        <label>Mobile</label>
        <input
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
        />

        <button type="submit">Update Profile</button>
      </form>

      <Link to="/admin/change-password">Change Password</Link>
    </div>
  );
}

export default MyProfile;
