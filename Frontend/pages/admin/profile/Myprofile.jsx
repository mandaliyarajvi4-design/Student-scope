
import React, { useEffect, useState } from "react";
import axios from "axios";

function MyProfile() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setProfile(res.data.user || res.data))
    .catch(err => console.error(err));
  }, []);

  const handleChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/auth/profile",
        profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Profile updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>My Profile</h2>
      <br />

      <div className="form-group">
        <label>Name</label>
        <input name="name" value={profile.name || ""} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input value={profile.email || ""} disabled />
      </div>

      <div className="form-group">
        <label>Mobile</label>
        <input name="mobile" value={profile.mobile || ""} onChange={handleChange} />
      </div>

      <button className="btn">Update Profile</button>
    </form>
  );
}

export default MyProfile;
