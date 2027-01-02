
import React, { useEffect, useState } from "react";
import axios from "axios";

function MyProfile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      const user = res.data.user || res.data;

      setProfile({
        name: user.name || "",
        email: user.email || "",
        mobile: user.mobile || ""
      });
    })
    .catch(err => console.error(err));
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/auth/profile",
        {
          name: profile.name,
          mobile: profile.mobile
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const oldUser = JSON.parse(localStorage.getItem("user") || "{}");

      localStorage.setItem(
        "user",
        JSON.stringify({ ...oldUser, ...profile })
      );

      alert("Profile updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>My Profile</h2>
      <br />

      <div className="form-group">
        <label>Full Name</label>
        <input
          value={profile.name}
          onChange={e =>
            setProfile({ ...profile, name: e.target.value })
          }
          required
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input value={profile.email} disabled />
      </div>

      <div className="form-group">
        <label>Mobile</label>
        <input
          value={profile.mobile}
          onChange={e =>
            setProfile({ ...profile, mobile: e.target.value })
          }
        />
      </div>

      <button className="btn" disabled={loading}>
        {loading ? "Updating..." : "Update Profile"}
      </button>
    </form>
  );
}

export default MyProfile;
