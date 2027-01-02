
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(`http://localhost:5000/api/admin/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setUser(res.data.user || res.data))
    .catch(err => console.error(err));
  }, [id]);

  if (!user) return <p>Loading user details...</p>;

  return (
    <div className="card">
      <h2>User Details</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Mobile:</b> {user.mobile}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Status:</b> {user.status}</p>
    </div>
  );
}

export default UserDetails;
